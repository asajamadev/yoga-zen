import { Link } from 'react-router-dom'
import { SITE, NAV_LINKS } from '../../lib/constants'
import { SocialLinks } from '../ui/SocialLinks'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function Footer() {
  return (
    <footer className="border-t border-zen-100 bg-zen-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🧘</span>
              <span className="font-serif text-lg font-semibold text-zen-800">
                {SITE.name}
              </span>
            </div>
            <p className="text-sm text-earth-600 leading-relaxed">
              Clases de yoga en grupos reducidos con atención personalizada.
              Encuentra tu equilibrio interior.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-zen-700 mb-3">Navegación</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-earth-600 hover:text-zen-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-zen-700 mb-3">Contacto</h4>
            <ul className="space-y-2 text-sm text-earth-600">
              <li>{SITE.email}</li>
              <li>{SITE.phone}</li>
              <li>{SITE.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-zen-700 mb-3">Seguinos</h4>
            <SocialLinks className="mb-4" />
            <WhatsAppButton />
          </div>
        </div>

        <div className="mt-10 border-t border-zen-200 pt-6 text-center text-xs text-earth-500">
          &copy; {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
