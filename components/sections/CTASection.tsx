'use client'

import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden" id="cta">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[300px] bg-brand-purple/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-2xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
          Start organizing your tasks today
        </h2>
        <p className="text-text-secondary text-lg mb-8">
          Join thousands of productive people. Free forever — no credit card needed.
        </p>

        <Button variant="primary" size="xl" icon={<ArrowRight className="w-5 h-5" />}>
          Get Started Free
        </Button>

        <p className="text-text-secondary text-xs mt-4">
          Free plan · No credit card · Cancel anytime
        </p>
      </div>
    </section>
  )
}

