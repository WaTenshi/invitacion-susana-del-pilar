import type { PropsWithChildren, ReactNode } from 'react'
import { motion } from 'motion/react'

export function Reveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <span className="heading-star" aria-hidden="true">✦</span>
    </header>
  )
}

export function PendingValue({ value }: { value: string }) {
  const pending = value.startsWith('[')
  return <span className={pending ? 'pending-value' : undefined}>{value}</span>
}

export function CloudDivider() {
  return <div className="cloud-divider" aria-hidden="true"><span /><span /><span /></div>
}
