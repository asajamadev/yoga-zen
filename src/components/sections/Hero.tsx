import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { WhatsAppButton } from '../ui/WhatsAppButton'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-zen-50/80 via-earth-50 to-sage-50/80" />
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-zen-200/30 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-sage-200/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-zen-900 sm:text-5xl lg:text-6xl">
              Encuentra tu{' '}
              <span className="text-zen-600">equilibrio interior</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-earth-600 leading-relaxed lg:mx-0">
              Clases de yoga en grupos reducidos con atención personalizada.
              Conecta con tu cuerpo, libera tu mente y transforma tu vida.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link to="/registro">
                <Button size="lg">
                  Comienza tu viaje
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <WhatsAppButton message="Hola! Quiero info sobre las clases de yoga 🙏" />
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-earth-500 lg:justify-start">
              <span>🧘 Grupos reducidos</span>
              <span>🌿 Todos los niveles</span>
              <span>💚 Profesores certificados</span>
            </div>
          </div>
          <div className="flex-1">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
              alt="Mujer practicando yoga al aire libre"
              className="h-auto w-full max-w-lg rounded-3xl object-cover shadow-xl lg:mx-auto"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
