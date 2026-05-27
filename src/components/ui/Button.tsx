import { type ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-zen-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        {
          'bg-zen-600 text-white hover:bg-zen-700': variant === 'primary',
          'bg-sage-600 text-white hover:bg-sage-700': variant === 'secondary',
          'border-2 border-zen-600 text-zen-700 hover:bg-zen-50': variant === 'outline',
          'text-zen-700 hover:bg-zen-100': variant === 'ghost',
        },
        {
          'px-4 py-1.5 text-sm': size === 'sm',
          'px-6 py-2.5 text-base': size === 'md',
          'px-8 py-3 text-lg': size === 'lg',
        },
        className,
      )}
      {...props}
    />
  )
}
