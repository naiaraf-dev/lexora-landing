import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/sora'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

const descripcion =
  'Gestión de expedientes judiciales para abogados, estudios jurídicos y áreas legales: clientes, causas, estados y tareas, previsión y pago de sentencia, y Litis, el asistente con IA.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Lexora · La causa completa, en un solo lugar',
    template: '%s · Lexora',
  },
  description: descripcion,
  applicationName: 'Lexora',
  keywords: ['gestión de expedientes', 'software para abogados', 'estudio jurídico', 'causas judiciales', 'pago de sentencia', 'IA legal'],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Lexora',
    title: 'Lexora · La causa completa, en un solo lugar',
    description: descripcion,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lexora · La causa completa, en un solo lugar',
    description: descripcion,
  },
}

export const viewport: Viewport = {
  themeColor: '#070b18',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="bg-ink-950">
      <body className="bg-ink-950 font-sans text-slate-200 antialiased">{children}</body>
    </html>
  )
}
