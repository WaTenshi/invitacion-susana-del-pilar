import { ImagePlus } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { CloudDivider, Reveal, SectionHeading } from './shared'

export function WelcomeSection() {
  const imageSrc = invitationData.media.welcomeImage || invitationData.media.familyImage
  const hasImage = Boolean(imageSrc)
  return (
    <section className="welcome-section section-shell" aria-labelledby="welcome-title">
      <CloudDivider />
      <Reveal className="welcome-grid">
        <div className="cloud-frame">
          {hasImage ? (
            <img src={imageSrc} alt="Patucos de bebé junto a una luna de madera y flores secas" loading="lazy" />
          ) : (
            <div className="image-placeholder" role="img" aria-label="Espacio reservado para una fotografía familiar o ecografía">
              <ImagePlus size={28} />
              <span>Tu fotografía familiar<br />o ecografía</span>
            </div>
          )}
        </div>
        <div>
          <SectionHeading eyebrow="Con mucha alegría">Queremos compartir contigo</SectionHeading>
          <p className="lead-copy" id="welcome-title">{invitationData.messages.welcome}</p>
          <p className="signature">Con cariño,<br /><strong>{invitationData.parents.mother} y {invitationData.parents.father}</strong></p>
        </div>
      </Reveal>
    </section>
  )
}
