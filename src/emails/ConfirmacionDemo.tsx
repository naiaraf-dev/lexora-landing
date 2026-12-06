import { Heading, Link, Text } from '@react-email/components'
import { textoUrl, urlSitio } from '@/lib/sitio'
import { Marco, colores } from './_compartido/Marco'

/**
 * Respuesta automática a quien pidió la demo (solo con AUTO_REPLY_ENABLED=true).
 * A propósito recibe únicamente el nombre de pila: el mail no repite el mensaje, la organización
 * ni ningún otro texto que haya escrito la persona.
 */

export type ConfirmacionDemoProps = {
  /** nombre de pila ya recortado con nombreDePila(); igual se valida al armar el saludo */
  nombre: string
  sitio: string
}

export const ASUNTO_CONFIRMACION = 'Recibimos tu pedido de demo de Lexora'

/** Primera palabra del nombre, máximo 30 caracteres. */
export function nombreDePila(nombre: string) {
  return (nombre.normalize('NFC').trim().split(/\s+/)[0] ?? '').slice(0, 30)
}

// solo letras de cualquier idioma (tildes, ñ, ü…), apóstrofo (recto o tipográfico) y guion
const SOLO_LETRAS = /^[\p{L}'’-]+$/u

/**
 * Saludo sin puntuación final: "Hola, Ana", o "Hola" a secas si el nombre trae algo que no sean letras
 * (links, etiquetas, números). El título lo usa tal cual y el texto plano le agrega ":".
 */
export function saludo(nombre: string) {
  const limpio = nombre.normalize('NFC')
  return SOLO_LETRAS.test(limpio) ? `Hola, ${limpio}` : 'Hola'
}

const parrafos = [
  'Recibimos tu pedido de demo de Lexora. Te vamos a escribir a la brevedad para coordinar el día y el horario.',
  'La demo es guiada y usa datos de prueba, así que no hace falta que prepares nada.',
]

export function textoConfirmacionDemo({ nombre, sitio }: ConfirmacionDemoProps) {
  return [`${saludo(nombre)}:`, '', ...parrafos.flatMap((p) => [p, '']), 'Equipo Lexora', sitio].join('\n')
}

const estiloParrafo = { color: colores.texto, fontSize: '15px', lineHeight: '24px', margin: '0 0 16px' }

export default function ConfirmacionDemo({ nombre, sitio }: ConfirmacionDemoProps) {
  return (
    <Marco
      sitio={sitio}
      vistaPrevia="Te escribimos a la brevedad para coordinar el día y el horario de tu demo."
      pie="Recibiste este mail porque pediste una demo en el sitio de Lexora."
    >
      <Heading as="h1" className="lx-texto" style={{ color: colores.texto, fontSize: '22px', lineHeight: '30px', fontWeight: 700, margin: '0 0 20px' }}>
        {saludo(nombre)}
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
          {textoUrl(sitio)}
        </Link>
      </Text>
    </Marco>
  )
}

// Datos ficticios, solo para la vista previa (npm run email:dev)
ConfirmacionDemo.PreviewProps = {
  nombre: 'Ana',
  sitio: urlSitio,
} satisfies ConfirmacionDemoProps
