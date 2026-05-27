import { MapPin, Award, Heart } from 'lucide-react'

export default function About() {
  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl font-semibold text-zen-800">
            Sobre Nosotros
          </h1>
          <p className="mt-4 text-earth-600 max-w-2xl mx-auto">
            Yoga Zen nació del deseo de crear un espacio íntimo donde cada persona
            pueda conectar consigo misma a través de la práctica del yoga.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 mb-16">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-zen-700 mb-4">
              Nuestra Filosofía
            </h2>
            <p className="text-earth-600 leading-relaxed mb-4">
              Creemos que el yoga es para todos. En un mundo que corre cada vez más rápido,
              ofrecemos un espacio de pausa, de respiración, de conexión.
            </p>
            <p className="text-earth-600 leading-relaxed">
              Nuestras clases en grupos reducidos permiten que cada alumno reciba la atención
              que merece, respetando sus tiempos y su proceso individual.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <Heart className="mt-1 h-6 w-6 shrink-0 text-zen-500" />
              <div>
                <h3 className="font-medium text-zen-700">Atención Personalizada</h3>
                <p className="text-sm text-earth-600">Máximo 5 alumnos por clase</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Award className="mt-1 h-6 w-6 shrink-0 text-zen-500" />
              <div>
                <h3 className="font-medium text-zen-700">Profesores Certificados</h3>
                <p className="text-sm text-earth-600">Con años de experiencia y formación continua</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="mt-1 h-6 w-6 shrink-0 text-zen-500" />
              <div>
                <h3 className="font-medium text-zen-700">Espacio Zen</h3>
                <p className="text-sm text-earth-600">Estudio equipado con todo lo necesario</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
