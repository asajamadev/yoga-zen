export const SITE = {
  name: 'Yoga Zen',
  tagline: 'Encuentra tu equilibrio interior',
  description: 'Clases de yoga en grupos reducidos con atención personalizada',
  phone: '+5491123456789',
  email: 'hola@yogazen.com',
  address: 'Av. Libertador 1234, CABA, Argentina',
  whatsapp: '5491123456789',
  instagram: '@yogazen',
  facebook: 'yogazen',
} as const

export const NAV_LINKS = [
  { label: 'Inicio', path: '/' },
  { label: 'Clases', path: '/clases' },
  { label: 'Precios', path: '/precios' },
  { label: 'Nosotros', path: '/nosotros' },
  { label: 'Contacto', path: '/contacto' },
] as const

export const DAYS_OF_WEEK = [
  'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado',
] as const
