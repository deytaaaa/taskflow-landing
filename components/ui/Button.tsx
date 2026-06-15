import * as React from 'react'
import { cn } from '@/lib/utils'

type ButtonProps = {
  variant: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  icon?: React.ReactNode
  children: React.ReactNode
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>

const variants: Record<ButtonProps['variant'], string> = {
  primary:
    'bg-brand-purple hover:bg-brand-purple/90 text-white shadow-lg shadow-brand-purple/30',
  outline: 'border border-brand-purple/50 text-brand-purple hover:bg-brand-purple/10',
  ghost: 'text-text-secondary hover:text-text-primary hover:bg-white/5',
}

const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
  xl: 'px-8 py-4 text-lg',
}

export function Button({
  variant,
  size = 'md',
  icon,
  children,
  className,
  type,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type ?? 'button'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}

