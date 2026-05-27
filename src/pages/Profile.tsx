import { User } from 'lucide-react'
import { Button } from '../components/ui/Button'

export default function Profile() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zen-100 text-zen-600">
            <User className="h-8 w-8" />
          </div>
          <div>
            <h1 className="font-serif text-3xl font-semibold text-zen-800">Mi Perfil</h1>
            <p className="text-earth-600">Gestioná tu información y reservas</p>
          </div>
        </div>

        <div className="rounded-2xl border border-zen-100 bg-white p-6 mb-8">
          <h2 className="font-medium text-zen-700 mb-4">Datos personales</h2>
          <div className="space-y-3 text-sm text-earth-600">
            <p><span className="font-medium text-zen-600">Nombre:</span> —</p>
            <p><span className="font-medium text-zen-600">Email:</span> —</p>
            <p><span className="font-medium text-zen-600">Teléfono:</span> —</p>
          </div>
          <Button variant="outline" size="sm" className="mt-4">Editar perfil</Button>
        </div>

        <div className="rounded-2xl border border-zen-100 bg-white p-6">
          <h2 className="font-medium text-zen-700 mb-4">Mis próximas clases</h2>
          <p className="text-sm text-earth-500">No tenés reservas activas.</p>
        </div>
      </div>
    </div>
  )
}
