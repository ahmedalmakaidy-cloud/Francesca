import { useCallback, useEffect, useRef, useState } from 'react'

// One <audio> element, able to play the whole episode or one exact clip [start, end]
export function useAudio(src) {
  const ref = useRef(null)
  const stopAt = useRef(null)
  const raf = useRef(0)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [clipKey, setClipKey] = useState(null)

  useEffect(() => {
    const a = new Audio(src)
    a.preload = 'metadata'
    ref.current = a
    const tick = () => {
      setTime(a.currentTime)
      if (stopAt.current != null && a.currentTime >= stopAt.current) {
        a.pause()
        stopAt.current = null
      }
      if (!a.paused) raf.current = requestAnimationFrame(tick)
    }
    const onPlay = () => { setPlaying(true); cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(tick) }
    const onPause = () => { setPlaying(false); setClipKey(null); setTime(a.currentTime) }
    const onSeeked = () => setTime(a.currentTime)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('ended', onPause)
    a.addEventListener('seeked', onSeeked)
    return () => { a.pause(); cancelAnimationFrame(raf.current); a.src = '' }
  }, [src])

  const toggle = useCallback(() => {
    const a = ref.current
    if (!a) return
    stopAt.current = null
    setClipKey(null)
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }, [])

  const seek = useCallback((t, play = true) => {
    const a = ref.current
    if (!a) return
    stopAt.current = null
    setClipKey(null)
    a.currentTime = t
    setTime(t)
    if (play) a.play().catch(() => {})
  }, [])

  // Play exactly from start to end; calling again with the same key stops it
  const clip = useCallback((start, end, key = `${start}-${end}`) => {
    const a = ref.current
    if (!a) return
    if (clipKey === key && !a.paused) { a.pause(); return }
    a.pause()
    a.currentTime = start
    stopAt.current = end
    a.play().then(() => setClipKey(key)).catch(() => {})
  }, [clipKey])

  return { ref, time, playing, clipKey, toggle, seek, clip }
}

export const fmt = (t) => {
  const s = Math.max(0, Math.floor(t))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
