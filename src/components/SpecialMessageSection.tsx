import { MoonStar } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Reveal } from './shared'

export function SpecialMessageSection() {
  return (
    <section className="special-section section-shell" aria-labelledby="special-title">
      <Reveal className="special-card">
        <div className="hanging-moon" aria-hidden="true"><span /><MoonStar size={38} /></div>
        <span className="special-star special-star-one" aria-hidden="true">✦</span>
        <span className="special-star special-star-two" aria-hidden="true">✧</span>
        <p className="eyebrow">Un mensaje para ti</p>
        <h2 id="special-title">Querida {invitationData.baby.displayName}</h2>
        <blockquote>“{invitationData.messages.special}”</blockquote>
        <p className="signature">Con amor, mamá y papá</p>
      </Reveal>
    </section>
  )
}
