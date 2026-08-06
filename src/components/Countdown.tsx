import { invitationData } from '../data/invitationData'
import { useCountdown } from '../hooks/useCountdown'
import { Reveal, SectionHeading } from './shared'

export function Countdown() {
  const countdown = useCountdown(invitationData.event.date)
  const units = [
    ['Días', countdown.days],
    ['Horas', countdown.hours],
    ['Minutos', countdown.minutes],
    ['Segundos', countdown.seconds],
  ] as const

  return (
    <section className="countdown-section section-shell" aria-labelledby="countdown-title">
      <Reveal>
        <SectionHeading eyebrow="Cada día falta un poquito menos">La espera más bonita</SectionHeading>
        <div id="countdown-title" className="sr-only">Cuenta regresiva para el baby shower</div>
        {countdown.isPending ? (
          <div className="pending-card">
            <span>✦</span>
            <p>La cuenta regresiva aparecerá aquí cuando agreguemos la fecha del encuentro.</p>
            <code>[FECHA ISO]</code>
          </div>
        ) : countdown.isToday ? (
          <p className="today-message">¡Hoy celebramos la llegada de {invitationData.baby.displayName}!</p>
        ) : (
          <div className="countdown-grid">
            {units.map(([label, value]) => (
              <div className="countdown-cloud" key={label}>
                <strong>{String(value).padStart(2, '0')}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  )
}
