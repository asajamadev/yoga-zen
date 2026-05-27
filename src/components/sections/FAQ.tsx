import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

const faqs = [
  {
    q: '¿Necesito experiencia previa?',
    a: 'No, nuestras clases están diseñadas para todos los niveles, desde principiantes hasta avanzados. Cada clase se adapta al nivel de los participantes.',
  },
  {
    q: '¿Qué debo llevar a clase?',
    a: 'Ropa cómoda, una botella de agua y muchas ganas. Nosotros proveemos mats y todos los accesorios necesarios.',
  },
  {
    q: '¿Cuántas personas hay por clase?',
    a: 'Máximo 5 personas por clase. Esto garantiza atención personalizada y un ambiente íntimo y tranquilo.',
  },
  {
    q: '¿Cómo funcionan las reservas?',
    a: 'Podes reservar tu lugar online a través de nuestra web. Las clases se confirman con el pago anticipado.',
  },
  {
    q: '¿Cuál es el costo por clase?',
    a: 'Tenemos planes flexibles: clase suelta, packs de 5 o 10 clases, y membresía mensual ilimitada. Consultá nuestra sección de precios.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl font-semibold text-zen-800 sm:text-4xl">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-zen-100 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left cursor-pointer"
              >
                <span className="font-medium text-zen-700">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    'h-5 w-5 text-zen-500 transition-transform',
                    openIndex === i && 'rotate-180',
                  )}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4 text-sm text-earth-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
