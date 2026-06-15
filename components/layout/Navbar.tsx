'use client'

import * as React from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-brand-purple/30 to-brand-blue/15 border border-white/10 flex items-center justify-center">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 2L3 14H11L9 22L21 9H13L13 2Z"
            fill="url(#paint0)"
          />
          <defs>
            <linearGradient
              id="paint0"
              x1="4"
              y1="2"
              x2="21"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#60A5FA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="leading-tight">
        <p className="text-sm text-text-secondary">TaskFlow</p>
        <p className="text-base font-bold text-text-primary">Manage Tasks</p>
      </div>
    </div>
  )
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="hidden lg:flex items-center gap-7">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          onClick={() => onNavigate?.()}
          className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium"
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all ${
        scrolled ? 'bg-surface-bg/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#" className="flex items-center" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <NavLinks onNavigate={() => setOpen(false)} />

        <div className="hidden lg:flex gap-3">
          <Button variant="ghost">Log in</Button>
          <Button variant="primary">Get Started Free</Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          className="lg:hidden h-10 w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-5 h-5 text-text-primary" /> : <Menu className="w-5 h-5 text-text-primary" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-6 pb-6">
          <div className="border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl p-4">
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-text-primary hover:text-text-secondary transition-colors text-sm font-medium px-2 py-2 rounded-xl hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <Button variant="ghost" className="flex-1">
                Log in
              </Button>
              <Button variant="primary" className="flex-1">
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

