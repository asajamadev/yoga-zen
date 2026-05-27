import { Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Clase Suelta',
    price: '1500',
    description: 'Perfecta para probar',
    features: ['1 clase de yoga', 'Acceso a cualquier horario', 'Mat y accesorios incluidos'],
  },
  {
    name: 'Pack 5 Clases',
    price: '6500',
    description: 'Ahorrá por clase',
    features: ['5 clases de yoga', 'Válido por 2 meses', 'Mat y accesorios incluidos', 'Clase de recuperación gratis'],
    popular: false,
  },
  {
    name: 'Pack 10 Clases',
    price: '11000',
    description: 'El más elegido',
    features: ['10 clases de yoga', 'Válido por 3 meses', 'Mat y accesorios incluidos', 'Clase de recuperación gratis', '1 clase de regalo'],
    popular: true,
  },
  {
    name: 'Mensual Ilimitado',
    price: '15000',
    description: 'Para los que no paran',
    features: ['Clases ilimitadas por mes', 'Sin límite de horarios', 'Mat y accesorios incluidos', 'Clase de recuperación gratis', 'Acceso a workshops', 'Invitado gratis 1 vez'],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl font-semibold text-zen-800">
            Planes y Precios
          </h1>
          <p className="mt-4 text-earth-600 max-w-2xl mx-auto">
            Elegí el plan que mejor se adapte a tu práctica. Todos incluyen mat y accesorios.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-6 ${
                plan.popular
                  ? 'border-zen-500 bg-zen-50 shadow-md'
                  : 'border-zen-100 bg-white'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-zen-600 px-4 py-1 text-xs font-medium text-white">
                  Más popular
                </span>
              )}
              <h3 className="font-serif text-lg font-medium text-zen-700">{plan.name}</h3>
              <p className="mt-1 text-sm text-earth-500">{plan.description}</p>
              <div className="mt-4 mb-6">
                <span className="text-3xl font-semibold text-zen-800">${plan.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-earth-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-zen-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/registro">
                <Button variant={plan.popular ? 'primary' : 'outline'} className="w-full">
                  Elegir plan
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
