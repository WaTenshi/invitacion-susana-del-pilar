import { useEffect, useMemo, useState } from 'react'

export type CountdownValue = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isToday: boolean
  isPending: boolean
}

const calculate = (dateValue: string): CountdownValue => {
  const target = new Date(dateValue)
  if (Number.isNaN(target.getTime())) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false, isPending: true }
  }

  const now = new Date()
  const distance = target.getTime() - now.getTime()
  const sameDay = target.toDateString() === now.toDateString()
  if (distance <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: sameDay, isPending: false }
  }

  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor((distance / 3_600_000) % 24),
    minutes: Math.floor((distance / 60_000) % 60),
    seconds: Math.floor((distance / 1_000) % 60),
    isToday: sameDay,
    isPending: false,
  }
}

export function useCountdown(dateValue: string) {
  const initial = useMemo(() => calculate(dateValue), [dateValue])
  const [countdown, setCountdown] = useState(initial)

  useEffect(() => {
    setCountdown(calculate(dateValue))
    const interval = window.setInterval(() => setCountdown(calculate(dateValue)), 1000)
    return () => window.clearInterval(interval)
  }, [dateValue])

  return countdown
}
