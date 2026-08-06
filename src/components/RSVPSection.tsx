import { useCallback, useState } from 'react'
import { Check, HeartHandshake, X } from 'lucide-react'
import { Reveal, SectionHeading } from './shared'
import { WhatsAppNoticeModal } from './WhatsAppNoticeModal'

export function RSVPSection() {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false)
  const closeNotice = useCallback(() => setIsNoticeOpen(false), [])

  return (
    <>
      <section className="rsvp-section section-shell" id="confirmar" aria-labelledby="rsvp-title">
        <Reveal className="rsvp-card">
          <span className="rsvp-icon" aria-hidden="true"><HeartHandshake size={30} /></span>
          <SectionHeading eyebrow="Nos hará muy felices verte">¿Nos acompañas?</SectionHeading>
          <p id="rsvp-title">Por favor, confirma tu asistencia.</p>
          <div className="rsvp-actions">
            <button className="primary-button" type="button" onClick={() => setIsNoticeOpen(true)}><Check size={18} /> Confirmar asistencia</button>
            <button className="secondary-button" type="button" onClick={() => setIsNoticeOpen(true)}><X size={17} /> No podré asistir</button>
          </div>
        </Reveal>
      </section>
      <WhatsAppNoticeModal isOpen={isNoticeOpen} onClose={closeNotice} />
    </>
  )
}
