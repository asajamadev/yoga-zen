import { Heart, Wind, Battery, Users } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Bienestar físico',
    description: 'Mejora tu flexibilidad, fuerza y postura con prácticas guiadas paso a paso.',
  },
  {
    icon: Wind,
    title: 'Paz mental',
    description: 'Reduce el estrés y la ansiedad a través de la respiración consciente y la meditación.',
  },
  {
    icon: Battery,
    title: 'Energía vital',
    description: 'Recarga tu cuerpo y mente con cada sesión. Saldrás renovado y lleno de vitalidad.',
  },
  {
    icon: Users,
    title: 'Grupos reducidos',
    description: 'Máximo 5 personas por clase. Atención personalizada y adaptación a tu nivel.',
  },
]

export function Benefits() {
  return (
    <section className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-semibold text-zen-800 sm:text-4xl">
            ¿Por qué practicar con nosotros?
          </h2>
          <p className="mt-4 text-earth-600 max-w-2xl mx-auto">
            Creemos en el poder transformador del yoga cuando se practica en un entorno
            íntimo y con atención personalizada.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="group text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zen-100 text-zen-600 transition-colors group-hover:bg-zen-200">
                <benefit.icon className="h-7 w-7" />
              </div>
              <h3 className="font-serif text-lg font-medium text-zen-700">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm text-earth-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
