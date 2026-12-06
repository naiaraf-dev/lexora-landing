import { Button, Heading, Text } from '@react-email/components'
import { urlSitio } from '@/lib/sitio'
import { Marco, colores } from './_compartido/Marco'

/**
 * Mail interno con cada pedido de demo (lo recibe el equipo en CONTACT_TO_EMAIL).
 * Todos los datos del formulario se insertan como texto: React escapa el contenido, no hay HTML crudo.
 */

export type PedidoDemoProps = {
  nombre: string
  email: string
  organizacion?: string
  /** etiqueta legible del perfil (no el valor interno) */
  perfil: string
  equipo: string
  mensaje?: string
  /** momento del pedido en ISO; se muestra en hora de Argentina */
  recibido: string
  sitio: string
}

const ASUNTO_RESPUESTA = 'Demo de Lexora'

/** "05/12/2026 a las 14:32" en hora de Argentina */
export function fechaArgentina(iso: string) {
  const partes = new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date(iso))
  const p = (t: string) => partes.find((x) => x.type === t)?.value ?? ''
  return `${p('day')}/${p('month')}/${p('year')} a las ${p('hour')}:${p('minute')}`
}

export function filasPedido(d: Pick<PedidoDemoProps, 'nombre' | 'email' | 'organizacion' | 'perfil' | 'equipo' | 'mensaje'>) {
  return [
    ['Nombre', d.nombre],
    ['Email', d.email],
    ['Organización', d.organizacion || '—'],
    ['Perfil', d.perfil],
    ['Equipo', d.equipo],
    ['Mensaje', d.mensaje || '—'],
  ] as const
}

/** Versión de texto plano del mismo mail (para clientes sin HTML y filtros de spam). */
export function textoPedidoDemo(d: PedidoDemoProps) {
  return [
    'Nuevo pedido de demo',
    '',
    ...filasPedido(d).map(([k, v]) => `${k}: ${v}`),
    '',
    `Responder a ${d.nombre}: ${d.email} (asunto: "${ASUNTO_RESPUESTA}")`,
    '',
    `Pedido recibido el ${fechaArgentina(d.recibido)} (hora de Argentina).`,
  ].join('\n')
}

/** Texto que muestra la bandeja junto al asunto: "Nombre · Perfil · Equipo", hasta 90 caracteres. */
export function vistaPreviaPedido({ nombre, perfil, equipo }: Pick<PedidoDemoProps, 'nombre' | 'perfil' | 'equipo'>) {
  const texto = [nombre, perfil, equipo].join(' · ')
  return texto.length > 90 ? `${texto.slice(0, 89).trimEnd()}…` : texto
}

export default function PedidoDemo(props: PedidoDemoProps) {
  const filas = filasPedido(props)
  const mailto = `mailto:${props.email}?subject=${encodeURIComponent(ASUNTO_RESPUESTA)}`

  return (
    <Marco
      sitio={props.sitio}
      vistaPrevia={vistaPreviaPedido(props)}
      pie={`Pedido recibido el ${fechaArgentina(props.recibido)} (hora de Argentina) desde el formulario de la landing.`}
    >
      <Heading as="h1" className="lx-texto" style={{ color: colores.texto, fontSize: '22px', lineHeight: '30px', fontWeight: 700, margin: '0 0 20px' }}>
        Nuevo pedido de demo
      </Heading>

      <table role="presentation" width="100%" cellPadding={0} cellSpacing={0} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <tbody>
          {filas.map(([etiqueta, valor], i) => (
            <tr key={etiqueta}>
              <td
                className="lx-suave lx-linea"
                style={{
                  color: colores.suave,
                  fontSize: '13px',
                  lineHeight: '20px',
                  padding: '10px 16px 10px 0',
                  verticalAlign: 'top',
                  whiteSpace: 'nowrap',
                  width: '1%',
                  borderTop: i === 0 ? 'none' : `1px solid ${colores.linea}`,
                }}
              >
                {etiqueta}
              </td>
              <td
                className="lx-texto lx-linea"
                style={{
                  color: colores.texto,
                  fontSize: '15px',
                  lineHeight: '22px',
                  padding: '10px 0',
                  verticalAlign: 'top',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  borderTop: i === 0 ? 'none' : `1px solid ${colores.linea}`,
                }}
              >
                {valor}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Button
        href={mailto}
        style={{
          backgroundColor: colores.marca,
          color: '#ffffff',
          fontSize: '15px',
          fontWeight: 600,
          lineHeight: '20px',
          borderRadius: '8px',
          padding: '12px 22px',
          marginTop: '24px',
          textDecoration: 'none',
          display: 'inline-block',
        }}
      >
        Responder a {props.nombre}
      </Button>

      <Text className="lx-suave" style={{ color: colores.suave, fontSize: '13px', lineHeight: '20px', margin: '16px 0 0' }}>
        También podés responder este mail: la respuesta le llega directo a {props.email}.
      </Text>
    </Marco>
  )
}

// Datos ficticios, solo para la vista previa (npm run email:dev)
PedidoDemo.PreviewProps = {
  nombre: 'Ana Gómez',
  email: 'ana.gomez@example.com',
  organizacion: 'Estudio Gómez & Asociados',
  perfil: 'Estudio jurídico',
  equipo: '2 a 5 personas',
  mensaje: 'Hola, somos un estudio laboralista y queremos ver cómo funciona la previsión y el pago de sentencia.\nGracias.',
  recibido: '2026-12-05T17:32:00.000Z',
  sitio: urlSitio,
} satisfies PedidoDemoProps
