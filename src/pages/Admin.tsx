import { Settings } from 'lucide-react'

export default function Admin() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-3 mb-8">
          <Settings className="h-8 w-8 text-zen-600" />
          <h1 className="font-serif text-3xl font-semibold text-zen-800">Panel Admin</h1>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {['Gestionar Clases', 'Ver Reservas', 'Usuarios', 'Horarios', 'Precios', 'Reportes'].map((item) => (
            <div key={item} className="rounded-2xl border border-zen-100 bg-white p-6 hover:shadow-sm transition-shadow cursor-pointer">
              <h3 className="font-medium text-zen-700">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
