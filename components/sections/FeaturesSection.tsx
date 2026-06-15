'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { features } from '@/lib/data/features'
import { GlassCard } from '@/components/ui/GlassCard'
import { FeatureIcon, type FeatureIconName } from '@/components/icons/FeatureIcons'
import { SectionHeading } from '@/components/ui/SectionHeading'



function iconTint(color: string) {
  switch (color) {
    case 'purple':
      return 'text-brand-purple'
    case 'blue':
      return 'text-brand-blue'
    case 'green':
      return 'text-green-400'
    case 'yellow':
      return 'text-yellow-400'
    case 'pink':
      return 'text-pink-400'
    case 'cyan':
      return 'text-cyan-400'
    default:
      return 'text-brand-purple'
  }
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="FEATURES"
          title="Everything you need to stay productive"
          subtitle="TaskFlow brings smart organization, smooth workflows, and beautiful dark-mode UX in one place."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <GlassCard className="p-6 group cursor-pointer h-full">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                  <FeatureIcon
                    name={f.icon as FeatureIconName}
                    className={`w-6 h-6 ${iconTint(f.color)}`}
                  />
                </div>

                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {f.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {f.description}
                </p>

                <div className="mt-5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-px bg-gradient-to-r from-brand-purple/60 via-brand-blue/60 to-transparent" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

