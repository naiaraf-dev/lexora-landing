import { z } from 'zod'
import { perfiles, tamanos } from './config'

export const contactoSchema = z.object({
  nombre: z.string().trim().min(2, 'Contanos tu nombre.').max(80, 'Máximo 80 caracteres.'),
  email: z.string().trim().toLowerCase().email('Revisá el email, no parece válido.').max(120),
  organizacion: z.string().trim().max(120, 'Máximo 120 caracteres.').optional().or(z.literal('')),
  perfil: z.enum(perfiles.map((p) => p.valor) as [string, ...string[]], { message: 'Elegí una opción.' }),
  tamano: z.enum(tamanos as unknown as [string, ...string[]], { message: 'Elegí una opción.' }),
  mensaje: z.string().trim().max(1000, 'Máximo 1000 caracteres.').optional().or(z.literal('')),
  // casilla obligatoria: el formulario manda "si" solo si está tildada
  privacidad: z.literal('si', { message: 'Tenés que aceptar la política de privacidad para enviar el pedido' }),
})

export type ContactoInput = z.infer<typeof contactoSchema>

export type ContactoState = {
  status: 'idle' | 'ok' | 'error'
  message?: string
  errors?: Partial<Record<keyof ContactoInput, string>>
  values?: Partial<Record<keyof ContactoInput, string>>
}
