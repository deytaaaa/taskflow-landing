import * as React from 'react'
import { cn } from '@/lib/utils'

export function GlassCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]',
        'hover:border-brand-purple/40 hover:bg-white/8 transition-all duration-300',
        className
      )}
    >
      {children}
    </div>
  )
}

