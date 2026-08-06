import { Music2, Pause, Volume2, VolumeX } from 'lucide-react'

type Props = {
  isPlaying: boolean
  isMuted: boolean
  isAvailable: boolean
  togglePlay: () => void
  toggleMute: () => void
}

export function MusicControl({ isPlaying, isMuted, isAvailable, togglePlay, toggleMute }: Props) {
  if (!isAvailable) return null
  return (
    <div className="music-control" aria-label="Controles de música">
      <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}>
        {isPlaying ? <Pause size={18} /> : <Music2 size={18} />}
      </button>
      <button type="button" onClick={toggleMute} aria-label={isMuted ? 'Activar sonido' : 'Silenciar música'}>
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
    </div>
  )
}
