import { SITE } from '../lib/constants'

export function getWhatsAppLink(message?: string) {
  const text = message
    ? encodeURIComponent(message)
    : encodeURIComponent('Hola! Quiero info sobre las clases de yoga 🙏')
  return `https://wa.me/${SITE.whatsapp}?text=${text}`
}
