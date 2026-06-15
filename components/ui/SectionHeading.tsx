import * as React from 'react'

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
}) {
  return (
    <div
      className={
        centered
          ? 'text-center mx-auto mb-10 max-w-2xl'
          : 'mb-10'
      }
    >
      {eyebrow && (
        <div
          className={
            centered
              ? 'text-sm tracking-widest text-text-accent font-semibold'
              : 'text-sm tracking-widest text-text-accent font-semibold'
          }
        >
          {eyebrow}
        </div>
      )}
      <h2
        className={
          centered
            ? 'text-3xl md:text-4xl font-bold text-text-primary mt-3'
            : 'text-3xl md:text-4xl font-bold text-text-primary mt-3'
        }
      >
        {title}
      </h2>
      {subtitle && (
        <p className={centered ? 'text-text-secondary text-lg mt-4' : 'text-text-secondary text-base mt-4'}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

