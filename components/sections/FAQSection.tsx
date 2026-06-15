'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { faqs } from '@/lib/data/faq'

export default function FAQSection() {
  const [openId, setOpenId] = React.useState<number | null>(null)

  return (
    <section id="faq" className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, answered"
          subtitle="Everything you need to know about TaskFlow."
          centered
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const id = idx
                const isOpen = openId === id
                return (
                  <div
                    key={faq.q}
                    className="border border-surface-border rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : id)}
                      className="w-full flex items-center justify-between px-6 py-4 text-left text-text-primary font-medium hover:bg-white/3 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={
                          'w-5 h-5 text-brand-purple transition-transform duration-300 ' +
                          (isOpen ? 'rotate-180' : '')
                        }
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-text-secondary text-sm leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

