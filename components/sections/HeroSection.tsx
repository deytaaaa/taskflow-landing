'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { AnimatedTaskCard } from '@/components/ui/AnimatedTaskCard'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const word = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

function Word({ children }: { children: string }) {
  return (
    <motion.span variants={word}>
      {children}&nbsp;
    </motion.span>
  )
}

export default function HeroSection() {
  return (
    <section className="relative pt-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Decorative orbs */}
      <div className="absolute left-0 top-24 w-[500px] h-[300px] orb-purple" />
      <div className="absolute right-0 top-10 w-[500px] h-[300px] orb-blue" />

      <div className="relative max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
              <span className="text-sm text-text-secondary">🏷</span>
              <span className="text-sm text-text-secondary">
                Trusted by <span className="text-text-primary font-semibold">10,000+</span> users
              </span>
            </div>

            <motion.h1
              className="mt-6 text-5xl md:text-7xl font-heading font-bold leading-tight"
              variants={container}
              initial="hidden"
              animate="show"
            >
              <Word>Manage</Word>
              <Word>Tasks.</Word>
              <br />
              <Word>Stay</Word>
              <Word>Focused.</Word>
              <br />
              <Word>Get</Word>
              <Word>Things</Word>
              <Word>Done.</Word>
            </motion.h1>

            <p className="mt-6 text-text-secondary text-base md:text-lg max-w-xl leading-relaxed">
              A modern task manager designed to simplify your workflow and help you
              finish what matters—faster.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                Get Started Free
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<Play className="w-5 h-5" />}
              >
                View Demo
              </Button>
            </motion.div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs text-text-secondary">
              <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
                ⚡ Smart reminders
              </span>
              <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
                🔒 Encrypted data
              </span>
              <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
                🎯 Priority labels
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full h-[520px]">
              {/* App mockup */}
              <div className="absolute inset-x-0 top-10 mx-auto w-[540px] max-w-full rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
                {/* Simple mock UI */}
                <div className="h-14 flex items-center justify-between px-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-purple/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-blue/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  </div>
                  <div className="text-xs text-text-secondary font-medium">
                    taskflow.app
                  </div>
                </div>
                <div className="p-6">
                  <div className="h-20 rounded-2xl bg-white/5 border border-white/10" />
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="rounded-2xl bg-white/5 border border-white/10 p-3"
                      >
                        <div className="text-xs text-text-secondary mb-3">
                          {i === 0 ? 'To Do' : i === 1 ? 'In Progress' : 'Done'}
                        </div>
                        <div className="space-y-2">
                          <div className="h-10 rounded-xl bg-white/5 border border-white/10" />
                          <div className="h-10 rounded-xl bg-white/5 border border-white/10" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                className="absolute -top-2 -right-2 w-[240px]"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <AnimatedTaskCard
                  title="Design Review"
                  priority="High"
                  due="Today"
                  tag="🔴"
                />
              </motion.div>

              <motion.div
                className="absolute bottom-12 -left-6 w-[220px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <AnimatedTaskCard
                  title="Write Blog Post"
                  priority="Medium"
                  due="Tomorrow"
                  tag="🟡"
                />
              </motion.div>

              <motion.div
                className="absolute top-48 -right-8 w-[210px]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3.5, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <AnimatedTaskCard
                  title="Deploy v2.0"
                  priority="Low"
                  due="Friday"
                  tag="🟢"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

