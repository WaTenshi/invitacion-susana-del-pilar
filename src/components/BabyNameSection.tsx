import { motion } from 'motion/react'
import { invitationData } from '../data/invitationData'

export function BabyNameSection() {
  return (
    <section className="name-section section-shell" aria-labelledby="baby-name">
      <div className="name-cloud name-cloud-left" aria-hidden="true" />
      <div className="name-cloud name-cloud-right" aria-hidden="true" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p>Estamos esperando con todo nuestro amor a</p>
        <h2 id="baby-name">{invitationData.baby.displayName}</h2>
        <div className="constellation" aria-hidden="true">✦ <span>·</span> ✧ <span>·</span> ✦</div>
      </motion.div>
    </section>
  )
}
