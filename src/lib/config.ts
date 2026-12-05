// Datos públicos de contacto que se muestran en la página (opcionales).
// El destino real de los pedidos de demo se configura en .env (CONTACT_TO_EMAIL).
export const contacto = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? '',
}

export const perfiles = [
  { valor: 'independiente', label: 'Abogado independiente' },
  { valor: 'estudio', label: 'Estudio jurídico' },
  { valor: 'area-legal', label: 'Área legal de empresa' },
] as const

export const tamanos = ['Solo yo', '2 a 5 personas', '6 a 20 personas', 'Más de 20'] as const
