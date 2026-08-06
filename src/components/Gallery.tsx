import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { invitationData } from '../data/invitationData'
import { Reveal, SectionHeading } from './shared'

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const gallery = invitationData.gallery

  const close = useCallback(() => setActiveIndex(null), [])
  const move = useCallback((direction: number) => {
    if (activeIndex === null || gallery.length === 0) return
    setActiveIndex((activeIndex + direction + gallery.length) % gallery.length)
  }, [activeIndex, gallery])

  useEffect(() => {
    if (activeIndex === null) return
    closeButtonRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [activeIndex, close, move])

  return (
    <section className="gallery-section section-shell" aria-labelledby="gallery-title">
      <Reveal>
        <SectionHeading eyebrow="Pedacitos de nuestra historia">Recuerdos que atesoramos</SectionHeading>
        <div id="gallery-title" className="sr-only">Galería familiar</div>
        {gallery.length ? (
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <button type="button" className="gallery-item" key={image.src} onClick={() => setActiveIndex(index)} aria-label={`Ampliar: ${image.alt}`}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                {image.caption && <span>{image.caption}</span>}
              </button>
            ))}
          </div>
        ) : (
          <div className="gallery-empty">
            <div className="empty-photo empty-photo-one"><ImagePlus size={25} /></div>
            <div className="empty-photo empty-photo-two"><span>✦</span></div>
            <div className="empty-photo empty-photo-three"><ImagePlus size={25} /></div>
            <p>Muy pronto llenaremos este espacio de recuerdos.</p>
          </div>
        )}
      </Reveal>

      <AnimatePresence>
        {activeIndex !== null && gallery[activeIndex] && (
          <motion.div className="gallery-modal" role="dialog" aria-modal="true" aria-label="Vista ampliada de la galería" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && close()}>
            <button ref={closeButtonRef} type="button" className="modal-close" onClick={close} aria-label="Cerrar galería"><X /></button>
            {gallery.length > 1 && <button type="button" className="modal-nav modal-prev" onClick={() => move(-1)} aria-label="Imagen anterior"><ChevronLeft /></button>}
            <motion.figure key={gallery[activeIndex].src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
              <img src={gallery[activeIndex].src} alt={gallery[activeIndex].alt} />
              {gallery[activeIndex].caption && <figcaption>{gallery[activeIndex].caption}</figcaption>}
            </motion.figure>
            {gallery.length > 1 && <button type="button" className="modal-nav modal-next" onClick={() => move(1)} aria-label="Imagen siguiente"><ChevronRight /></button>}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
