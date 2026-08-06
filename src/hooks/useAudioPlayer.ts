import { useCallback, useEffect, useRef, useState } from 'react'

export function useAudioPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isAvailable, setIsAvailable] = useState(true)

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.22
    audio.preload = 'none'
    const markUnavailable = () => setIsAvailable(false)
    const markAvailable = () => setIsAvailable(true)
    audio.addEventListener('error', markUnavailable)
    audio.addEventListener('canplay', markAvailable)
    audioRef.current = audio
    return () => {
      audio.pause()
      audio.removeEventListener('error', markUnavailable)
      audio.removeEventListener('canplay', markAvailable)
      audio.src = ''
    }
  }, [src])

  const play = useCallback(async () => {
    try {
      await audioRef.current?.play()
      setIsPlaying(true)
      setIsAvailable(true)
    } catch {
      setIsPlaying(false)
    }
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else void play()
  }, [isPlaying, pause, play])

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return
    audioRef.current.muted = !audioRef.current.muted
    setIsMuted(audioRef.current.muted)
  }, [])

  return { isPlaying, isMuted, isAvailable, play, pause, togglePlay, toggleMute }
}
