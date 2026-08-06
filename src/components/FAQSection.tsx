import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { invitationData } from '../data/invitationData'
import { Reveal, SectionHeading } from './shared'

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <section className="faq-section section-shell" aria-labelledby="faq-title">
      <Reveal>
        <SectionHeading eyebrow="Todo lo que necesitas saber">Preguntas frecuentes</SectionHeading>
        <div id="faq-title" className="sr-only">Preguntas frecuentes</div>
        <div className="faq-list">
          {invitationData.faq.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.question}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)}>
                    {item.question}<ChevronDown size={19} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-panel-${index}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                      <p>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
