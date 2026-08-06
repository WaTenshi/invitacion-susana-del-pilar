import { useState } from 'react'
import { Check, ChevronDown, Copy, Gift, Landmark, Sparkles } from 'lucide-react'
import { invitationData } from '../data/invitationData'
import { Reveal, SectionHeading } from './shared'

const icons = [Gift, Sparkles]

export function GiftSection() {
  const [detailsCopied, setDetailsCopied] = useState(false)
  const [showBankDetails, setShowBankDetails] = useState(false)
  const account = invitationData.bankAccount

  const copyAccountDetails = async () => {
    const accountDetails = [
      account.holder,
      `RUT: ${account.rutCopyValue}`,
      account.bank,
      account.accountType,
      `Número de cuenta: ${account.accountNumber}`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(accountDetails)
      setDetailsCopied(true)
      window.setTimeout(() => setDetailsCopied(false), 1800)
    } catch {
      setDetailsCopied(false)
    }
  }

  return (
    <section className="gift-section section-shell" aria-labelledby="gift-title">
      <Reveal>
        <SectionHeading eyebrow="Con todo nuestro cariño">Tu presencia es nuestro mejor regalo</SectionHeading>
        <p className="section-intro" id="gift-title">{invitationData.messages.gifts}</p>
        <div className="gift-grid">
          {invitationData.gifts.map((gift, index) => {
            const Icon = icons[index % icons.length]
            return <div className="gift-item" key={gift}><Icon size={21} strokeWidth={1.5} /><span>{gift}</span></div>
          })}
          <button
            type="button"
            className={showBankDetails ? 'gift-item gift-contribution is-open' : 'gift-item gift-contribution'}
            aria-expanded={showBankDetails}
            aria-controls="bank-details"
            onClick={() => setShowBankDetails((isOpen) => !isOpen)}
          >
            <Landmark size={21} strokeWidth={1.5} />
            <span>Aporte por transferencia</span>
            <small>{showBankDetails ? 'Ocultar datos' : 'Ver datos bancarios'} <ChevronDown size={14} /></small>
          </button>
        </div>
        {showBankDetails && (
          <div className="bank-gift-card" id="bank-details">
            <div className="bank-gift-heading">
              <p className="eyebrow">Datos para transferencia</p>
              <p>Si eliges esta opción, puedes utilizar los siguientes datos:</p>
            </div>
            <dl className="bank-details">
              <div className="bank-holder"><dt>Titular</dt><dd>{account.holder}</dd></div>
              <div><dt>RUT</dt><dd>{account.rut}</dd></div>
              <div><dt>Banco</dt><dd>{account.bank}</dd></div>
              <div><dt>Tipo de cuenta</dt><dd>{account.accountType}</dd></div>
              <div><dt>Número de cuenta</dt><dd>{account.accountNumber}</dd></div>
            </dl>
            <button type="button" className="copy-account-button" onClick={copyAccountDetails}>
              {detailsCopied ? <Check size={17} /> : <Copy size={17} />}
              {detailsCopied ? 'Datos copiados' : 'Copiar todos los datos'}
            </button>
            <p className="sr-only" aria-live="polite">{detailsCopied ? 'Todos los datos bancarios fueron copiados al portapapeles' : ''}</p>
          </div>
        )}
      </Reveal>
    </section>
  )
}
