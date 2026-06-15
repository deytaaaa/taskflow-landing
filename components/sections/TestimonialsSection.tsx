'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { testimonials } from '@/lib/data/testimonials'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="TESTIMONIALS"
          title="Loved by productive teams"
          subtitle="Real feedback from people who get things done faster."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="p-6 flex flex-col gap-4 relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-purple/10 rounded-full blur-[1px]" />

                <div className="relative flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <p className="relative text-text-secondary text-sm leading-relaxed flex-1">
                  “{t.quote}”
                </p>

                <div className="relative flex items-center gap-3 pt-2 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-brand-purple/30 flex items-center justify-center text-brand-purple font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">
                      {t.name}
                    </p>
                    <p className="text-text-secondary text-xs">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

