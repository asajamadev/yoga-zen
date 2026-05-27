import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { SITE, NAV_LINKS } from '../../lib/constants'
import { cn } from '../../utils/cn'
import { Button } from '../ui/Button'

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zen-100 bg-earth-50/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🧘</span>
          <span className="font-serif text-xl font-semibold text-zen-800">
            {SITE.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm font-medium transition-colors hover:text-zen-600',
                location.pathname === link.path
                  ? 'text-zen-700'
                  : 'text-earth-600',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login">
            <Button variant="ghost" size="sm">Ingresar</Button>
          </Link>
          <Link to="/registro">
            <Button size="sm">Registrarse</Button>
          </Link>
        </div>

        <button
          className="md:hidden cursor-pointer p-2 text-earth-700"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-zen-100 bg-earth-50 px-4 pb-4 md:hidden">
          <nav className="flex flex-col gap-3 pt-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={cn(
                  'text-sm font-medium transition-colors',
                  location.pathname === link.path
                    ? 'text-zen-700'
                    : 'text-earth-600',
                )}
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-zen-100" />
            <Link to="/login" onClick={() => setOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full">Ingresar</Button>
            </Link>
            <Link to="/registro" onClick={() => setOpen(false)}>
              <Button size="sm" className="w-full">Registrarse</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
