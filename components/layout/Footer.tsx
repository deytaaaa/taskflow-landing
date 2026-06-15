import * as React from 'react'





function FooterColumn({
  title,
  links,
}: {
  title: string
  links: string[]
}) {
  return (
    <div>
      <p className="text-text-primary font-semibold mb-4">{title}</p>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a
              href="#"
              className="text-text-secondary text-sm hover:text-text-primary transition-colors"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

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

function SocialIcons() {
  const items = [
    { label: 'Twitter' },
    { label: 'GitHub' },
    { label: 'LinkedIn' },
  ]

  return (
    <div className="flex items-center gap-3">
      {items.map(({ label }) => (
        <a
          key={label}
          href="#"
          aria-label={label}
          className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center text-text-secondary text-xs font-semibold"
        >
          {label.slice(0, 2).toUpperCase()}
        </a>
      ))}
    </div>
  )
}


export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="text-text-secondary text-sm mt-3 max-w-xs">
            The modern task manager for productive people.
          </p>
        </div>

        <FooterColumn
          title="Product"
          links={['Features', 'Pricing', 'Changelog', 'Roadmap']}
        />
        <FooterColumn
          title="Company"
          links={['About', 'Blog', 'Careers', 'Press']}
        />
        <FooterColumn
          title="Support"
          links={[
            'Help Center',
            'Contact',
            'Privacy Policy',
            'Terms',
          ]}
        />
      </div>

      <div
        className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4"
      >
        <p className="text-text-secondary text-xs">© 2025 TaskFlow. All rights reserved.</p>
        <SocialIcons />
      </div>
    </footer>
  )
}

