import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { invitationData, isPending } from '../data/invitationData'
import { PendingValue, Reveal, SectionHeading } from './shared'

export function LocationSection() {
  const mapPending = isPending(invitationData.location.googleMapsUrl) || isPending(invitationData.location.googleMapsEmbedUrl)
  const openMap = () => {
    if (!mapPending) window.open(invitationData.location.googleMapsUrl, '_blank', 'noopener,noreferrer')
  }
  return (
    <section className="location-section section-shell" aria-labelledby="location-title">
      <Reveal className="location-card">
        {mapPending ? (
          <div className="map-illustration" aria-hidden="true">
            <span className="map-road road-one" /><span className="map-road road-two" />
            <span className="map-pin"><MapPin size={29} fill="currentColor" /></span>
            <span className="map-star">✦</span>
          </div>
        ) : (
          <div className="map-embed">
            <iframe
              src={invitationData.location.googleMapsEmbedUrl}
              title={`Mapa de ${invitationData.location.address}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
        <div className="location-copy">
          <SectionHeading eyebrow="Te esperamos en">Nuestro punto de encuentro</SectionHeading>
          <h3 id="location-title">{invitationData.location.venueName}</h3>
          <p className="location-address">{invitationData.location.address}</p>
          <p>Sector {invitationData.location.sector}<br /><PendingValue value={invitationData.location.city} /></p>
          <div className="button-row">
            <button type="button" className="primary-button" onClick={openMap} disabled={mapPending}><MapPin size={18} /> Abrir en Google Maps</button>
            <button type="button" className="text-button" onClick={openMap} disabled={mapPending}><Navigation size={17} /> Cómo llegar <ExternalLink size={14} /></button>
          </div>
          {mapPending && <p className="helper-text">El enlace del mapa está pendiente de configurar.</p>}
        </div>
      </Reveal>
    </section>
  )
}
