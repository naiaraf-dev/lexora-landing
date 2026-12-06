'use server'

import { createElement } from 'react'
import { headers } from 'next/headers'
import { Resend } from 'resend'
import { perfiles } from '@/lib/config'
import { contactoSchema, type ContactoInput, type ContactoState } from '@/lib/contacto.schema'
import PedidoDemo, { textoPedidoDemo, type PedidoDemoProps } from '@/emails/PedidoDemo'
import ConfirmacionDemo, { ASUNTO_CONFIRMACION, nombreDePila, textoConfirmacionDemo } from '@/emails/ConfirmacionDemo'
import { urlSitio } from '@/emails/_compartido/Marco'

// Límite simple por IP: 5 pedidos cada 10 minutos.
// Vive en memoria de cada instancia; para tráfico real conviene Upstash/Redis.
// La IP es temporal (como dice la política de privacidad): se borra al vencer la ventana
// y nunca se asocia a los datos del pedido.
const VENTANA_MS = 10 * 60 * 1000
const MAXIMO = 5
const intentos = new Map<string, number[]>()

function limitado(ip: string) {
  const ahora = Date.now()
  // olvida las IP cuya ventana ya venció
  for (const [clave, tiempos] of intentos) {
    if (tiempos.every((t) => ahora - t >= VENTANA_MS)) intentos.delete(clave)
  }
  const recientes = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS)
  recientes.push(ahora)
  intentos.set(ip, recientes)
  return recientes.length > MAXIMO
}

function propsPedido(d: ContactoInput, recibido: Date): PedidoDemoProps {
  return {
    nombre: d.nombre,
    email: d.email,
    organizacion: d.organizacion || undefined,
    perfil: perfiles.find((p) => p.valor === d.perfil)?.label ?? d.perfil,
    equipo: d.tamano,
    mensaje: d.mensaje || undefined,
    recibido: recibido.toISOString(),
    sitio: urlSitio(),
  }
}

/**
 * Respuesta automática al interesado. Solo con AUTO_REPLY_ENABLED=true y después de enviar el mail interno.
 * Si falla, el pedido ya está enviado: no se muestra error, solo se registra.
 */
async function responderAlInteresado(resend: Resend, d: ContactoInput, equipo: string[]) {
  if (process.env.AUTO_REPLY_ENABLED !== 'true') return
  try {
    // solo el nombre de pila: el mail no repite nada más de lo que escribió la persona
    const props = { nombre: nombreDePila(d.nombre), sitio: urlSitio() }
    const { error } = await resend.emails.send({
      from: process.env.AUTO_REPLY_FROM || process.env.CONTACT_FROM_EMAIL || 'Lexora <onboarding@resend.dev>',
      to: d.email,
      replyTo: equipo,
      subject: ASUNTO_CONFIRMACION,
      react: createElement(ConfirmacionDemo, props),
      text: textoConfirmacionDemo(props),
    })
    if (error) throw new Error(error.message)
  } catch (e) {
    console.error('[contacto] Error en la respuesta automática (el pedido sí se envió):', e)
  }
}

export async function enviarContacto(_prev: ContactoState, formData: FormData): Promise<ContactoState> {
  const values = {
    nombre: String(formData.get('nombre') ?? ''),
    email: String(formData.get('email') ?? ''),
    organizacion: String(formData.get('organizacion') ?? ''),
    perfil: String(formData.get('perfil') ?? ''),
    tamano: String(formData.get('tamano') ?? ''),
    mensaje: String(formData.get('mensaje') ?? ''),
    privacidad: String(formData.get('privacidad') ?? ''),
  }

  // Honeypot: los bots completan este campo invisible. Respondemos "ok" sin enviar nada.
  if (String(formData.get('sitio_web') ?? '').length > 0) return { status: 'ok' }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'local'
  if (limitado(ip)) {
    return { status: 'error', message: 'Recibimos varios pedidos seguidos. Probá de nuevo en unos minutos.', values }
  }

  const parsed = contactoSchema.safeParse(values)
  if (!parsed.success) {
    const errors: ContactoState['errors'] = {}
    for (const issue of parsed.error.issues) {
      const campo = issue.path[0] as keyof ContactoInput
      errors[campo] ??= issue.message
    }
    return { status: 'error', message: 'Revisá los campos marcados.', errors, values }
  }

  const datos = parsed.data
  const apiKey = process.env.RESEND_API_KEY
  const destino = process.env.CONTACT_TO_EMAIL
  const remitente = process.env.CONTACT_FROM_EMAIL ?? 'Lexora <onboarding@resend.dev>'

  if (!apiKey || !destino) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[contacto] Falta RESEND_API_KEY o CONTACT_TO_EMAIL. Pedido recibido (no enviado):', datos)
      return { status: 'ok' }
    }
    console.error('[contacto] Falta configurar RESEND_API_KEY / CONTACT_TO_EMAIL')
    return { status: 'error', message: 'No pudimos enviar tu pedido ahora. Probá de nuevo más tarde.', values }
  }

  try {
    const resend = new Resend(apiKey)
    const equipo = destino.split(',').map((s) => s.trim()).filter(Boolean)
    const props = propsPedido(datos, new Date())
    const { error } = await resend.emails.send({
      from: remitente,
      to: equipo,
      replyTo: datos.email,
      subject: `Pedido de demo: ${datos.nombre}${datos.organizacion ? ` (${datos.organizacion})` : ''}`,
      react: createElement(PedidoDemo, props),
      text: textoPedidoDemo(props),
    })
    if (error) throw new Error(error.message)
    await responderAlInteresado(resend, datos, equipo)
    return { status: 'ok' }
  } catch (e) {
    console.error('[contacto] Error al enviar:', e)
    return { status: 'error', message: 'No pudimos enviar tu pedido ahora. Probá de nuevo en unos minutos.', values }
  }
}
