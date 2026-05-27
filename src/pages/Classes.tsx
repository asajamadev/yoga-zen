import { Clock, Users, Sparkles } from 'lucide-react'

const classes = [
  {
    name: 'Hatha Yoga',
    description: 'Clase tradicional que combina posturas físicas, respiración y meditación. Ideal para principiantes.',
    level: 'Todos los niveles',
    duration: '60 min',
    capacity: 5,
  },
  {
    name: 'Vinyasa Flow',
    description: 'Secuencias dinámicas que fluyen al ritmo de la respiración. Perfecto para quienes buscan movimiento.',
    level: 'Intermedio',
    duration: '75 min',
    capacity: 5,
  },
  {
    name: 'Yoga Restaurativo',
    description: 'Clase suave con posturas mantenidas y soportes. Ideal para relajación profunda y recuperación.',
    level: 'Todos los niveles',
    duration: '60 min',
    capacity: 5,
  },
  {
    name: 'Yoga para Embarazadas',
    description: 'Clase adaptada para cada etapa del embarazo. Fortalecimiento y preparación para el parto.',
    level: 'Principiante',
    duration: '50 min',
    capacity: 6,
  },
]

export default function Classes() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl font-semibold text-zen-800">
            Nuestras Clases
          </h1>
          <p className="mt-4 text-earth-600 max-w-2xl mx-auto">
            Ofrecemos una variedad de estilos para que encuentres el que mejor se adapte a tus necesidades.
            Todas nuestras clases son en grupos reducidos.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {classes.map((cls) => (
            <div key={cls.name} className="rounded-2xl border border-zen-100 bg-white p-6 hover:shadow-md transition-shadow">
              <h3 className="font-serif text-xl font-medium text-zen-700 mb-2">{cls.name}</h3>
              <p className="text-sm text-earth-600 leading-relaxed mb-4">{cls.description}</p>
              <div className="flex flex-wrap gap-4 text-sm text-earth-500">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-zen-500" />
                  {cls.level}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-zen-500" />
                  {cls.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-zen-500" />
                  Máx. {cls.capacity} personas
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
