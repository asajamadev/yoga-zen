const testimonials = [
  {
    name: 'María García',
    text: 'Desde que empecé en Yoga Zen mi vida cambió. Las clases en grupos reducidos permiten que la profe se enfoque en cada una de nosotras.',
    rating: 5,
  },
  {
    name: 'Carlos López',
    text: 'Llegué sin saber nada de yoga y me sentí bienvenido desde el primer día. La atención personalizada marca la diferencia.',
    rating: 5,
  },
  {
    name: 'Ana Martínez',
    text: 'El mejor momento de mi semana es mi clase de yoga aquí. Salgo renovada y con una paz interior increíble.',
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="bg-zen-50 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-semibold text-zen-800 sm:text-4xl">
            Lo que dicen nuestros alumnos
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl bg-white p-8 shadow-sm">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-earth-700 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <p className="font-medium text-zen-700">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
