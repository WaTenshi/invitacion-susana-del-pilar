import { useEffect, useId, useRef } from 'react'
import { MessageCircleHeart, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { createPortal } from 'react-dom'

type WhatsAppNoticeModalProps = {
  isOpen: boolean
  onClose: () => void
}

export function WhatsAppNoticeModal({ isOpen, onClose }: WhatsAppNoticeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="whatsapp-modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            className="whatsapp-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
          >
            <button ref={closeButtonRef} type="button" className="whatsapp-modal-close" onClick={onClose} aria-label="Cerrar mensaje">
              <X size={19} />
            </button>
            <span className="whatsapp-modal-icon" aria-hidden="true"><MessageCircleHeart size={34} /></span>
            <p className="eyebrow">Para confirmar</p>
            <h3 id={titleId}>Escríbenos por WhatsApp</h3>
            <p>Avísanos por el mismo número de WhatsApp donde recibiste esta invitación.</p>
            <button type="button" className="primary-button" onClick={onClose}>Entendido</button>
            <span className="whatsapp-modal-star whatsapp-modal-star-one" aria-hidden="true">✦</span>
            <span className="whatsapp-modal-star whatsapp-modal-star-two" aria-hidden="true">✧</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
