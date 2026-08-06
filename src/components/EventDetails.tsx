import { CalendarDays, Clock3, Download, MapPin } from 'lucide-react'
import { invitationData, isPending } from '../data/invitationData'
import { PendingValue, Reveal, SectionHeading } from './shared'

const escapeIcs = (value: string) => value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n')
const formatIcsDate = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export function EventDetails() {
  const datePending = isPending(invitationData.event.date)
  const addToCalendar = () => {
    const start = new Date(invitationData.event.date)
    if (Number.isNaN(start.getTime())) return
    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000)
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitacion Susana del Pilar//ES', 'BEGIN:VEVENT',
      `UID:${start.getTime()}@susana-del-pilar`, `DTSTAMP:${formatIcsDate(new Date())}`,
      `DTSTART:${formatIcsDate(start)}`, `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${escapeIcs(`${invitationData.event.title} de ${invitationData.baby.displayName}`)}`,
      `LOCATION:${escapeIcs(invitationData.location.address)}`,
      `DESCRIPTION:${escapeIcs(invitationData.messages.welcome)}`, 'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'baby-shower-susana-del-pilar.ics'
    link.click()
    URL.revokeObjectURL(url)
  }

  const details = [
    { icon: CalendarDays, label: 'Fecha', value: invitationData.event.displayDate },
    { icon: Clock3, label: 'Hora', value: invitationData.event.displayTime },
    { icon: MapPin, label: 'Lugar', value: `${invitationData.location.venueName} · ${invitationData.location.sector}` },
  ]

  return (
    <section className="details-section section-shell" aria-labelledby="details-title">
      <Reveal>
        <SectionHeading eyebrow="Guarda este momento">Detalles del encuentro</SectionHeading>
        <div id="details-title" className="sr-only">Información del evento</div>
        <div className="details-grid">
          {details.map(({ icon: Icon, label, value }) => (
            <article className="detail-card" key={label}>
              <span className="detail-icon"><Icon size={23} strokeWidth={1.5} /></span>
              <div><p>{label}</p><strong><PendingValue value={value} /></strong></div>
            </article>
          ))}
        </div>
        <button className="secondary-button" type="button" disabled={datePending} onClick={addToCalendar} title={datePending ? 'Agrega primero la fecha ISO en invitationData.ts' : undefined}>
          <Download size={18} /> Agregar al calendario
        </button>
        {datePending && <p className="helper-text">Disponible al configurar la fecha del evento.</p>}
      </Reveal>
    </section>
  )
}
