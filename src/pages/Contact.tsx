import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { WhatsAppButton } from '../components/ui/WhatsAppButton'
import { SocialLinks } from '../components/ui/SocialLinks'
import { SITE } from '../lib/constants'
import type { ContactForm } from '../types'

const schema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(7, 'Teléfono inválido'),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
})

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactForm>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: ContactForm) => {
    console.log('Contact form:', data)
  }

  return (
    <div className="px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl font-semibold text-zen-800">Contacto</h1>
          <p className="mt-4 text-earth-600">Estamos para ayudarte. Contanos en qué podemos asistirte.</p>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-zen-700 mb-1">Nombre</label>
                <input
                  {...register('name')}
                  className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200"
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zen-700 mb-1">Email</label>
                <input
                  {...register('email')}
                  className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200"
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zen-700 mb-1">Teléfono</label>
                <input
                  {...register('phone')}
                  className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zen-700 mb-1">Mensaje</label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200 resize-none"
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
              </div>
              <Button type="submit">Enviar mensaje</Button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-xl font-medium text-zen-700 mb-4">Información de contacto</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-earth-600">
                  <Mail className="h-5 w-5 text-zen-500" />
                  <span>{SITE.email}</span>
                </div>
                <div className="flex items-center gap-3 text-earth-600">
                  <Phone className="h-5 w-5 text-zen-500" />
                  <span>{SITE.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-earth-600">
                  <MapPin className="h-5 w-5 text-zen-500" />
                  <span>{SITE.address}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-xl font-medium text-zen-700 mb-4">Escribinos por WhatsApp</h3>
              <WhatsAppButton />
            </div>

            <div>
              <h3 className="font-serif text-xl font-medium text-zen-700 mb-4">Seguinos en redes</h3>
              <SocialLinks iconSize={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
