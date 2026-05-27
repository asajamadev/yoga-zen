import { Calendar } from 'lucide-react'
import { Button } from '../components/ui/Button'

export default function Booking() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Calendar className="mx-auto h-12 w-12 text-zen-500 mb-4" />
        <h1 className="font-serif text-4xl font-semibold text-zen-800 mb-4">
          Reservá tu clase
        </h1>
        <p className="text-earth-600 mb-8">
          Iniciá sesión o registrate para ver los horarios disponibles y reservar tu lugar.
        </p>
        <div className="flex justify-center gap-4">
          <a href="/login"><Button variant="outline">Iniciar sesión</Button></a>
          <a href="/registro"><Button>Registrarse</Button></a>
        </div>
      </div>
    </div>
  )
}
