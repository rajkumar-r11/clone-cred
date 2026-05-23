import heroMedia from '../../assets/media.mp4'
import { useBackgroundVideo } from '../../hooks/useBackgroundVideo'

export function HeroVideo() {
  const videoRef = useBackgroundVideo()

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-cred-black">
      <video
        ref={videoRef}
        src={heroMedia}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden
      />

      {/* Lighter overlays so video stays visible */}
      <div className="absolute inset-0 bg-cred-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-cred-black/30 via-cred-black/55 to-cred-black/90" />
      <div className="absolute inset-0 bg-gradient-to-tr from-cred-purple/20 via-transparent to-cred-gold/10" />
      <div className="absolute inset-0 mesh-hero opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-cred-black to-transparent" />
    </div>
  )
}
