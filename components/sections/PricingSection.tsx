'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { plans } from '@/lib/data/pricing'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { SectionHeading } from '@/components/ui/SectionHeading'

export default function PricingSection() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="PRICING"
          title="Plans that scale with you"
          subtitle="Start free, upgrade when you need more power."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <GlassCard
                className={
                  'p-8 relative flex flex-col h-full ' +
                  (plan.highlighted
                    ? 'border-brand-purple/60 shadow-[0_0_40px_rgba(124,58,237,0.25)] scale-[1.02]'
                    : '')
                }
              >
                {plan.badge && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-purple text-white text-xs px-4 py-1 rounded-full">
                    {plan.badge}
                  </Badge>
                )}

                <div className="mb-6">
                  <p className="text-text-secondary text-sm mb-1">
                    {plan.name}
                  </p>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-bold text-text-primary">
                      {plan.currency}
                      {plan.price}
                    </span>
                    <span className="text-text-secondary mb-2">/{plan.period}</span>
                  </div>
                  <p className="text-text-accent text-sm mt-2">{plan.tagline}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => {
                    const isRemoved = f.startsWith('—')
                    return (
                      <li
                        key={f}
                        className={
                          'flex items-center gap-3 text-sm ' +
                          (isRemoved
                            ? 'text-text-secondary/40 line-through'
                            : 'text-text-secondary')
                        }
                      >
                        {!isRemoved && (
                          <Check className="w-4 h-4 text-brand-purple flex-shrink-0" />
                        )}
                        {f.replace('— ', '')}
                      </li>
                    )
                  })}
                </ul>

                <Button variant={plan.ctaVariant as 'primary' | 'outline' | 'ghost'} className="w-full">
                  {plan.cta}
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

