import { useEffect, useId, useRef } from 'react'
import { ArrowDown, ScrollText, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { createPortal } from 'react-dom'

type InvitationReminderModalProps = {
  isOpen: boolean
  onClose: () => void
  onContinue: () => void
}

export function InvitationReminderModal({ isOpen, onClose, onContinue }: InvitationReminderModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const continueButtonRef = useRef<HTMLButtonElement>(null)
  const shouldRestoreFocus = useRef(true)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    shouldRestoreFocus.current = true

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement?.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    continueButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (shouldRestoreFocus.current && previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [isOpen, onClose])

  const continueToInvitation = () => {
    shouldRestoreFocus.current = false
    onContinue()
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="opening-reminder-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            ref={dialogRef}
            className="opening-reminder-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <button type="button" className="opening-reminder-close" onClick={onClose} aria-label="Cerrar recordatorio">
              <X size={19} />
            </button>
            <span className="opening-reminder-icon" aria-hidden="true"><ScrollText size={34} /></span>
            <p className="eyebrow">Antes de comenzar</p>
            <h2 id={titleId}>Disfruta toda la invitación</h2>
            <p id={descriptionId}>Recorre cada detalle hasta el final y recuerda confirmar allí tu asistencia.</p>
            <button ref={continueButtonRef} type="button" className="primary-button" onClick={continueToInvitation}>
              Ver invitación <ArrowDown size={18} />
            </button>
            <span className="opening-reminder-star opening-reminder-star-one" aria-hidden="true">✦</span>
            <span className="opening-reminder-star opening-reminder-star-two" aria-hidden="true">✧</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
