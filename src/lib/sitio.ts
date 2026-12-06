// URL pública del sitio: única fuente para metadatos, mails y links.
// Sale de NEXT_PUBLIC_SITE_URL; este es el único valor por defecto (el sitio publicado),
// así los links y el logo de los mails funcionan aunque la variable falte.
const POR_DEFECTO = 'https://lexora-sistema.vercel.app'

/** "https://dominio" sin barra final. */
export function normalizarUrl(url: string) {
  return url.trim().replace(/\/+$/, '')
}

/** Texto visible de un link: la URL sin protocolo ni barra final ("dominio/ruta"). */
export function textoUrl(url: string) {
  return normalizarUrl(url).replace(/^https?:\/\//, '')
}

export const urlSitio = normalizarUrl(process.env.NEXT_PUBLIC_SITE_URL || POR_DEFECTO)
