import { invitationData } from '../data/invitationData'

export function Footer() {
  return (
    <footer>
      <p><span aria-hidden="true">✦</span> Hecho con amor para {invitationData.baby.displayName} <span aria-hidden="true">✦</span></p>
    </footer>
  )
}
