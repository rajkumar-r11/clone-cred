import { useEffect, useRef } from 'react'

export function useBackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true

    const play = () => {
      video.play().catch(() => {
        /* autoplay may be blocked until user gesture */
      })
    }

    if (video.readyState >= 2) play()
    else video.addEventListener('loadeddata', play, { once: true })

    return () => video.removeEventListener('loadeddata', play)
  }, [])

  return ref
}
