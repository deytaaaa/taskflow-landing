import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  title: 'TaskFlow — Manage Tasks. Stay Focused. Get Things Done.',
  description:
    'A modern task manager designed to boost productivity and simplify your workflow.',
  openGraph: {
    title: 'TaskFlow',
    description: 'Modern task management for productive people.',
    images: ['/images/og-image.png'],
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans bg-surface-bg text-text-primary antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  )
}

