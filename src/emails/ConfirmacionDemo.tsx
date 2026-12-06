import { Heading, Link, Text } from '@react-email/components'
import { Marco, colores, urlSitio } from './_compartido/Marco'

/**
 * Respuesta automática a quien pidió la demo (solo con AUTO_REPLY_ENABLED=true).
 * A propósito recibe únicamente el nombre de pila: el mail no repite el mensaje, la organización
 * ni ningún otro texto que haya escrito la persona.
 */

export type ConfirmacionDemoProps = {
  /** nombre de pila ya recortado con nombreDePila() */
  nombre: string
  sitio: string
}

export const ASUNTO_CONFIRMACION = 'Recibimos tu pedido de demo de Lexora'

/** Primera palabra del nombre, máximo 30 caracteres. */
export function nombreDePila(nombre: string) {
  return (nombre.trim().split(/\s+/)[0] ?? '').slice(0, 30)
}

const parrafos = [
  'Recibimos tu pedido de demo de Lexora. Te vamos a escribir a la brevedad para coordinar el día y el horario.',
  'La demo es guiada y usa datos de prueba, así que no hace falta que prepares nada.',
]

export function textoConfirmacionDemo({ nombre, sitio }: ConfirmacionDemoProps) {
  return [`Hola${nombre ? `, ${nombre}` : ''}:`, '', ...parrafos.flatMap((p) => [p, '']), 'Equipo Lexora', sitio].join('\n')
}

const estiloParrafo = { color: colores.texto, fontSize: '15px', lineHeight: '24px', margin: '0 0 16px' }

export default function ConfirmacionDemo({ nombre, sitio }: ConfirmacionDemoProps) {
  return (
    <Marco
      sitio={sitio}
      vistaPrevia="Te escribimos a la brevedad para coordinar la demo."
      pie="Recibiste este mail porque pediste una demo en el sitio de Lexora."
    >
      <Heading as="h1" className="lx-texto" style={{ color: colores.texto, fontSize: '22px', lineHeight: '30px', fontWeight: 700, margin: '0 0 20px' }}>
        Hola{nombre ? `, ${nombre}` : ''}
      </Heading>
      {parrafos.map((p) => (
        <Text key={p} className="lx-texto" style={estiloParrafo}>
          {p}
        </Text>
      ))}
      <Text className="lx-texto" style={{ ...estiloParrafo, margin: '24px 0 0' }}>
        Equipo Lexora
        <br />
        <Link href={sitio} className="lx-link" style={{ color: colores.marca, textDecoration: 'underline' }}>
          {sitio.replace(/^https?:\/\//, '')}
        </Link>
      </Text>
    </Marco>
  )
}

// Datos ficticios, solo para la vista previa (npm run email:dev)
ConfirmacionDemo.PreviewProps = {
  nombre: 'Ana',
  sitio: urlSitio(),
} satisfies ConfirmacionDemoProps
