import { Heart } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Reveal } from './shared'

export function HeroSection() {
  return (
    <section className="hero-section section-shell" aria-labelledby="hero-title">
      <div className="floating-star star-one" aria-hidden="true">✦</div>
      <div className="floating-star star-two" aria-hidden="true">✧</div>
      <Reveal className="hero-copy">
        <p className="eyebrow">Una pequeña estrella viene en camino</p>
        <h2 id="hero-title">Bienvenidos a nuestra <em>dulce espera</em></h2>
        <p>Junto a quienes más queremos, celebraremos la pronta llegada de nuestra niña.</p>
        <span className="heart-seal" aria-hidden="true"><Heart size={18} fill="currentColor" /></span>
        <p className="parents-line">{invitationData.parents.mother} <span>&</span> {invitationData.parents.father}</p>
      </Reveal>
    </section>
  )
}
