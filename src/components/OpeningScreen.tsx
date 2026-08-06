import { motion, useReducedMotion } from 'motion/react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { PendingValue } from './shared'

const floatingLayers: Array<{ className: string; y: number[]; duration: number; delay: number }> = [
  { className: 'opening-layer-elephant', y: [0, -10, 0, 7, 0], duration: 8.6, delay: 0 },
  { className: 'opening-layer-rabbit', y: [0, 8, 0, -9, 0], duration: 9.4, delay: .65 },
  { className: 'opening-layer-moon-left', y: [0, -8, 0, 6, 0], duration: 7.8, delay: .25 },
  { className: 'opening-layer-moon-right', y: [0, 7, 0, -8, 0], duration: 8.9, delay: 1.1 },
]

const twinklingStars = [
  { className: 'opening-twinkle-one', duration: 3.4, delay: 0 },
  { className: 'opening-twinkle-two', duration: 4.1, delay: .8 },
  { className: 'opening-twinkle-three', duration: 3.7, delay: 1.5 },
  { className: 'opening-twinkle-four', duration: 4.5, delay: .35 },
  { className: 'opening-twinkle-five', duration: 3.2, delay: 1.1 },
  { className: 'opening-twinkle-six', duration: 4.3, delay: 2 },
  { className: 'opening-twinkle-seven', duration: 3.9, delay: .55 },
]

export function OpeningScreen({ isOpen, onOpen }: { isOpen: boolean; onOpen: () => void }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className={isOpen ? 'opening-screen has-opened' : 'opening-screen'} aria-label="Portada de la invitación">
      <picture className="opening-art" aria-hidden="true">
        <source media="(min-width: 1000px)" srcSet={invitationData.media.desktopCoverImage} />
        <img src={invitationData.media.coverImage} alt="" fetchPriority="high" />
      </picture>
      {floatingLayers.map((layer) => (
        <motion.picture
          className={`opening-moving-layer ${layer.className}`}
          aria-hidden="true"
          key={layer.className}
          animate={shouldReduceMotion ? undefined : { y: layer.y }}
          transition={{ duration: layer.duration, repeat: Infinity, ease: 'easeInOut', delay: layer.delay }}
        >
          <source media="(min-width: 1000px)" srcSet={invitationData.media.movingDesktopCoverImage} />
          <img src={invitationData.media.movingCoverImage} alt="" />
        </motion.picture>
      ))}
      <div className="opening-wash" aria-hidden="true" />
      <div className="opening-twinkles" aria-hidden="true">
        {twinklingStars.map((star) => (
          <motion.span
            className={`opening-twinkle ${star.className}`}
            key={star.className}
            animate={shouldReduceMotion ? undefined : {
              opacity: [.28, 1, .45, .9, .28],
              scale: [.72, 1.28, .88, 1.12, .72],
              rotate: [0, 10, -5, 5, 0],
              filter: [
                'drop-shadow(0 0 0px rgba(255,220,120,0))',
                'drop-shadow(0 0 8px rgba(255,220,120,.95))',
                'drop-shadow(0 0 2px rgba(255,220,120,.35))',
                'drop-shadow(0 0 6px rgba(255,220,120,.75))',
                'drop-shadow(0 0 0px rgba(255,220,120,0))',
              ],
            }}
            transition={{ duration: star.duration, repeat: Infinity, ease: 'easeInOut', delay: star.delay }}
          >✦</motion.span>
        ))}
      </div>
      <motion.div
        className="opening-card"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <p className="opening-kicker"><Sparkles size={13} /> Estás invitado <Sparkles size={13} /></p>
        <p className="opening-small">a celebrar el</p>
        <h1><span>Baby</span><span>Shower</span></h1>
        <div className="gold-rule" aria-hidden="true"><span>✦</span></div>
        <p className="opening-small">En honor a</p>
        <p className="baby-script">{invitationData.baby.displayName}</p>
        <div className="opening-event">
          <p><PendingValue value={invitationData.event.displayDate} /></p>
          <span aria-hidden="true">•</span>
          <p><PendingValue value={invitationData.event.displayTime} /></p>
        </div>
        <p className="opening-place">{invitationData.location.venueName}<br />Sector {invitationData.location.sector}</p>
        <motion.button
          className="primary-button opening-button"
          type="button"
          onClick={onOpen}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Abrir invitación <ChevronDown size={18} />
        </motion.button>
      </motion.div>
      <p className="opening-footnote">Una dulce espera compartida con amor</p>
    </section>
  )
}
