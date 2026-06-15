'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { FeatureIcon } from '@/components/icons/FeatureIcons'

const steps = [
  {
    number: '01',
    icon: 'PlusCircle',
    title: 'Create Tasks',
    description:
      'Add tasks in seconds. Set a title, description, priority, and due date — or just jot it down quickly.',
    color: 'purple',
  },
  {
    number: '02',
    icon: 'LayoutDashboard',
    title: 'Organize by Board',
    description:
      'Drag tasks into your kanban columns: To Do, In Progress, and Done. Organize by project or category.',
    color: 'blue',
  },
  {
    number: '03',
    icon: 'TrendingUp',
    title: 'Track Progress',
    description:
      'Watch your productivity grow. View analytics, completed tasks, and celebrate your weekly wins.',
    color: 'green',
  },
]

import { LayoutDashboard, PlusCircle, TrendingUp } from 'lucide-react'

function StepIcon({
  name,
  className,
}: {
  name: 'PlusCircle' | 'LayoutDashboard' | 'TrendingUp'
  className?: string
}) {
  const map = {
    PlusCircle,
    LayoutDashboard,
    TrendingUp,
  } as const

  const Icon = map[name]
  return <Icon className={className} />
}


export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="px-6 py-20 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="Three simple steps"
          subtitle="TaskFlow is built for speed. Get organized in minutes."
          centered
        />

        <div className="relative">
          <div className="hidden lg:block absolute top-10 left-1/2 w-[calc(100%+80px)] h-px -translate-x-1/2 bg-gradient-to-r from-brand-purple/40 via-brand-blue/40 to-transparent border-dashed" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
{steps.map((s, idx) => (
              <motion.div

                key={s.number}
                initial={{ opacity: 0, x: idx === 0 ? -30 : idx === 2 ? 30 : 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <GlassCard className="p-8 h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="text-xs font-bold text-brand-purple bg-brand-purple/10 border border-brand-purple/30 rounded-full px-3 py-1 mb-5">
                      STEP {s.number}
                    </div>

                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-purple/30 to-brand-blue/20 flex items-center justify-center mb-6 shadow-lg shadow-brand-purple/20">
                      <StepIcon
                        name={s.icon as 'PlusCircle' | 'LayoutDashboard' | 'TrendingUp'}
                        className="w-10 h-10 text-white"
                      />
                    </div>

                    <h3 className="text-2xl font-bold text-text-primary mb-3">
                      {s.title}
                    </h3>
                    <p className="text-text-secondary max-w-xs leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

