import type { ReactNode } from 'react'
import { Body, Container, Head, Html, Img, Preview, Section, Text } from '@react-email/components'

/**
 * Marco común de los mails de Lexora: franja oscura con el logo (es blanco con fondo transparente,
 * así que se ve igual en modo claro y oscuro), tarjeta de 600 px y pie.
 * Todos los estilos van en línea (Gmail ignora buena parte de <style>). El bloque de <style> solo
 * suma el modo oscuro para los clientes que respetan prefers-color-scheme (Apple Mail, Outlook);
 * Gmail en el celular invierte los colores por su cuenta, y la paleta está pensada para que eso quede bien.
 * Esta carpeta empieza con "_" para que la vista previa de React Email no la liste como un mail.
 */

export const colores = {
  fondo: '#eef1f7',
  tarjeta: '#ffffff',
  franja: '#0b1020',
  texto: '#0f172a',
  suave: '#64748b',
  linea: '#e2e8f0',
  marca: '#4f51d4',
}

export const fuente =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

const modoOscuro = `
  :root { color-scheme: light dark; supported-color-schemes: light dark; }
  @media (prefers-color-scheme: dark) {
    /* Body de React Email repite el fondo en una celda interna sin la clase: se pinta también esa */
    .lx-fondo, .lx-fondo > table > tbody > tr > td { background-color: #070b18 !important; }
    .lx-tarjeta { background-color: #0e1731 !important; border-color: #1c2852 !important; }
    .lx-texto { color: #e2e8f0 !important; }
    .lx-suave { color: #94a3b8 !important; }
    .lx-linea { border-color: #1c2852 !important; }
    .lx-link { color: #a5b4fc !important; }
  }
  [data-ogsc] .lx-tarjeta { background-color: #0e1731 !important; }
  [data-ogsc] .lx-texto { color: #e2e8f0 !important; }
  [data-ogsc] .lx-suave { color: #94a3b8 !important; }
`

/** URL pública del sitio, sin barra final. Si no está configurada, la del sitio publicado (así el logo carga en Gmail). */
export function urlSitio(valor = process.env.NEXT_PUBLIC_SITE_URL) {
  return (valor || 'https://lexora-sistema.vercel.app').replace(/\/+$/, '')
}

export function Marco({
  sitio,
  vistaPrevia,
  pie,
  children,
}: {
  sitio: string
  vistaPrevia: string
  pie: ReactNode
  children: ReactNode
}) {
  return (
    <Html lang="es" dir="ltr">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <meta name="supported-color-schemes" content="light dark" />
        <style>{modoOscuro}</style>
      </Head>
      <Preview>{vistaPrevia}</Preview>
      <Body className="lx-fondo" style={{ backgroundColor: colores.fondo, margin: 0, padding: '24px 12px', fontFamily: fuente }}>
        <Container style={{ maxWidth: '600px', width: '100%', margin: '0 auto' }}>
          <Section style={{ backgroundColor: colores.franja, borderRadius: '12px 12px 0 0', padding: '22px 28px' }}>
            <Img src={`${sitio}/media/logo.png`} alt="Lexora" width="140" height="22" style={{ display: 'block', border: 0 }} />
          </Section>
          <Section
            className="lx-tarjeta"
            style={{
              backgroundColor: colores.tarjeta,
              border: `1px solid ${colores.linea}`,
              borderTop: 0,
              borderRadius: '0 0 12px 12px',
              padding: '28px',
            }}
          >
            {children}
          </Section>
          <Text className="lx-suave" style={{ color: colores.suave, fontSize: '12px', lineHeight: '18px', textAlign: 'center', margin: '16px 0 0' }}>
            {pie}
          </Text>
        </Container>
      </Body>
    </Html>
  )
}
