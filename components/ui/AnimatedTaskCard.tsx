'use client'

import * as React from 'react'
import { motion } from 'framer-motion'

function MiniTask({
  title,
  priority,
  due,
  tag,
  delay = 0,
  className,
}: {
  title: string
  priority: 'High' | 'Medium' | 'Low'
  due: string
  tag: string
  delay?: number
  className?: string
}) {
  const colorMap: Record<typeof priority, { dot: string; border: string }> = {
    High: { dot: 'bg-red-500/90', border: 'border-red-500/40' },
    Medium: { dot: 'bg-yellow-400/90', border: 'border-yellow-400/40' },
    Low: { dot: 'bg-green-400/90', border: 'border-green-400/40' },
  }

  const c = colorMap[priority]

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      className={
        'rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-4 shadow-[0_0_30px_rgba(124,58,237,0.12)] ' +
        (className ?? '')
      }
    >
      <div className="flex items-center justify-between gap-3">
        <div className={"h-2.5 w-2.5 rounded-full " + c.dot} />
        <span className="text-sm">{tag}</span>
      </div>
      <div className="mt-3">
        <p className="text-sm font-semibold text-text-primary">{title}</p>
        <p className="mt-1 text-xs text-text-secondary">{priority} priority · Due {due}</p>
      </div>
    </motion.div>
  )
}

export function AnimatedTaskCard({
  title,
  priority,
  due,
  tag,
}: {
  title: string
  priority: 'High' | 'Medium' | 'Low'
  due: string
  tag: string
}) {
  return (
    <div className="relative w-[340px] max-w-full">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-brand-purple/20 via-brand-blue/10 to-brand-purple/20 blur-xl" />

      <div className="relative">
        <motion.div
          className="rounded-[2.2rem] border border-white/10 bg-white/5 backdrop-blur-md p-5 shadow-[0_18px_60px_rgba(0,0,0,0.45)]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-purple" />
              <span className="text-xs font-semibold text-text-secondary">Today</span>
            </div>
            <div className="text-xs text-text-secondary">3 tasks</div>
          </div>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div>
                <p className="text-sm font-semibold text-text-primary">Design Review</p>
                <p className="text-xs text-text-secondary">High · Due Today</p>
              </div>
              <div className="text-sm">🔴</div>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div>
                <p className="text-sm font-semibold text-text-primary">Write Blog Post</p>
                <p className="text-xs text-text-secondary">Medium · Due Tomorrow</p>
              </div>
              <div className="text-sm">🟡</div>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-3">
              <div>
                <p className="text-sm font-semibold text-text-primary">Deploy v2.0</p>
                <p className="text-xs text-text-secondary">Low · Due Friday</p>
              </div>
              <div className="text-sm">🟢</div>
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute -top-10 -left-4 w-[190px]">
          <MiniTask
            title="Design Review"
            priority="High"
            due="Today"
            tag="🔴"
            delay={0.15}
            className="rotate-[-6deg]"
          />
        </div>
        <div className="pointer-events-none absolute -bottom-16 -left-12 w-[190px]">
          <MiniTask
            title="Write Blog Post"
            priority="Medium"
            due="Tomorrow"
            tag="🟡"
            delay={0.35}
            className="rotate-[6deg]"
          />
        </div>
        <div className="pointer-events-none absolute -bottom-10 -right-6 w-[190px]">
          <MiniTask
            title="Deploy v2.0"
            priority="Low"
            due="Friday"
            tag="🟢"
            delay={0.55}
            className="rotate-[-4deg]"
          />
        </div>
      </div>
    </div>
  )
}

