import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import type { AuthForm } from '../types'

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<AuthForm>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: AuthForm) => {
    console.log('Login:', data)
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-semibold text-zen-800">Bienvenida/o</h1>
          <p className="mt-2 text-sm text-earth-600">Ingresá a tu cuenta</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zen-700 mb-1">Email</label>
            <input
              {...register('email')}
              className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200"
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-zen-700 mb-1">Contraseña</label>
            <input
              type="password"
              {...register('password')}
              className="w-full rounded-xl border border-zen-200 bg-white px-4 py-2.5 text-sm focus:border-zen-400 focus:outline-none focus:ring-2 focus:ring-zen-200"
            />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>
          <Button type="submit" className="w-full">Ingresar</Button>
        </form>
        <p className="mt-6 text-center text-sm text-earth-600">
          ¿No tenés cuenta?{' '}
          <Link to="/registro" className="font-medium text-zen-600 hover:text-zen-700">
            Registrate
          </Link>
        </p>
      </div>
    </div>
  )
}
