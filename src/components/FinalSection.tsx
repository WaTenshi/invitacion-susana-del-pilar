import { useCallback, useState } from 'react'
import { ArrowUp, Check, Heart } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Reveal } from './shared'
import { WhatsAppNoticeModal } from './WhatsAppNoticeModal'

export function FinalSection() {
  const [isNoticeOpen, setIsNoticeOpen] = useState(false)
  const closeNotice = useCallback(() => setIsNoticeOpen(false), [])

  return (
    <>
      <section className="final-section section-shell" aria-labelledby="final-title">
        <Reveal className="final-card">
          <div className="final-art" style={{ backgroundImage: `url(${invitationData.media.movingCoverImage})` }} aria-hidden="true" />
          <div className="final-content">
            <span className="final-star" aria-hidden="true">✦</span>
            <p className="eyebrow">{invitationData.messages.final}</p>
            <h2 id="final-title"><small>Baby Shower de</small>{invitationData.baby.displayName}</h2>
            <p className="signature">Con amor,<br /><strong>{invitationData.parents.mother} y {invitationData.parents.father}</strong></p>
            <Heart className="final-heart" size={21} fill="currentColor" aria-hidden="true" />
            <div className="final-actions">
              <button type="button" className="primary-button" onClick={() => setIsNoticeOpen(true)}><Check size={18} /> Confirmar asistencia</button>
              <button type="button" className="text-button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={17} /> Volver al inicio</button>
            </div>
          </div>
        </Reveal>
      </section>
      <WhatsAppNoticeModal isOpen={isNoticeOpen} onClose={closeNotice} />
    </>
  )
}
