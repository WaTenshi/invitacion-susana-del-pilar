import { useRef, useState } from 'react'
import { OpeningScreen } from './components/OpeningScreen'
import { InvitationReminderModal } from './components/InvitationReminderModal'
import { MusicControl } from './components/MusicControl'
import { HeroSection } from './components/HeroSection'
import { WelcomeSection } from './components/WelcomeSection'
import { BabyNameSection } from './components/BabyNameSection'
import { Countdown } from './components/Countdown'
import { EventDetails } from './components/EventDetails'
import { LocationSection } from './components/LocationSection'
import { RSVPSection } from './components/RSVPSection'
import { GiftSection } from './components/GiftSection'
import { Gallery } from './components/Gallery'
import { SpecialMessageSection } from './components/SpecialMessageSection'
import { FAQSection } from './components/FAQSection'
import { FinalSection } from './components/FinalSection'
import { Footer } from './components/Footer'
import { invitationData } from './data/invitationData'
import { useAudioPlayer } from './hooks/useAudioPlayer'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [isReminderOpen, setIsReminderOpen] = useState(false)
  const contentRef = useRef<HTMLElement>(null)
  const audio = useAudioPlayer(invitationData.media.audio)

  const openInvitation = () => {
    setIsReminderOpen(false)
    setIsOpen(true)
    void audio.play()
    window.setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth' }), 500)
  }

  return (
    <div className={isOpen ? 'site invitation-open' : 'site'}>
      <OpeningScreen isOpen={isOpen} onOpen={() => setIsReminderOpen(true)} />
      <InvitationReminderModal
        isOpen={isReminderOpen}
        onClose={() => setIsReminderOpen(false)}
        onContinue={openInvitation}
      />
      <main ref={contentRef} id="invitacion" className={isOpen ? 'invitation-content is-visible' : 'invitation-content'}>
        <HeroSection />
        <WelcomeSection />
        <BabyNameSection />
        <Countdown />
        <EventDetails />
        <LocationSection />
        <RSVPSection />
        <GiftSection />
        {invitationData.gallery.length > 0 && <Gallery />}
        <SpecialMessageSection />
        <FAQSection />
        <FinalSection />
      </main>
      <Footer />
      {isOpen && <MusicControl {...audio} />}
    </div>
  )
}
