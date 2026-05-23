import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  FiAward,
  FiCreditCard,
  FiShield,
  FiStar,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi'
import trustMedia from '../../assets/media.mp4'
import { useBackgroundVideo } from '../../hooks/useBackgroundVideo'

const smoothEase = [0.45, 0.05, 0.55, 0.95] as const

function OrbitIcon({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className: string
  delay?: number
}) {
  return (
    <motion.div
      className={`absolute flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-cred-elevated/90 text-cred-gold shadow-lg backdrop-blur-md ${className}`}
      animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: smoothEase,
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

export function TrustVisual() {
  const videoRef = useBackgroundVideo()

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 sm:aspect-[5/6]"
      >
        {/* Background video */}
        <video
          ref={videoRef}
          src={trustMedia}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          aria-hidden
        />

        <div className="absolute inset-0 bg-gradient-to-b from-cred-purple/50 via-cred-black/75 to-cred-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgb(107_76_230/0.35),transparent_55%)]" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(255 255 255 / 0.5) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.5) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Floating credit card */}
        <motion.div
          className="absolute right-5 top-20 z-10 w-36 rounded-xl border border-white/20 bg-gradient-to-br from-cred-purple/60 to-cred-elevated p-3 shadow-xl backdrop-blur-md sm:right-8 sm:top-24 sm:w-40"
          initial={{ opacity: 0, x: 20, rotate: 8 }}
          whileInView={{ opacity: 1, x: 0, rotate: 6 }}
          viewport={{ once: false }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            opacity: { delay: 0.2, duration: 0.6 },
            x: { delay: 0.2, duration: 0.6 },
            rotate: { delay: 0.2, duration: 0.6 },
            y: { duration: 6, repeat: Infinity, ease: smoothEase, delay: 0.8 },
          }}
        >
          <div className="mb-3 flex items-center justify-between">
            <FiCreditCard className="text-cred-gold" size={18} />
            <span className="text-[9px] font-bold uppercase tracking-wider text-cred-teal">
              Elite
            </span>
          </div>
          <p className="font-mono text-xs tracking-widest text-cred-cream/80">
            •••• 4289
          </p>
          <p className="mt-2 font-display text-sm font-bold text-white">PLATINUM</p>
        </motion.div>

        {/* Orbiting icons */}
        <OrbitIcon className="left-6 top-32" delay={0}>
          <FiAward size={18} />
        </OrbitIcon>
        <OrbitIcon className="right-8 top-44" delay={0.5}>
          <FiStar size={18} />
        </OrbitIcon>
        <OrbitIcon className="left-10 bottom-36" delay={1}>
          <FiTrendingUp size={18} />
        </OrbitIcon>

        {/* Center member hub */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <div className="relative">
            <motion.div
              className="absolute -inset-4 rounded-full border border-cred-gold/20"
              animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 4, repeat: Infinity, ease: smoothEase }}
            />
            <motion.div
              className="absolute -inset-8 rounded-full border border-cred-purple/30"
              animate={{ scale: [1, 1.12, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: smoothEase, delay: 0.5 }}
            />

            <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-cred-gold/60 bg-gradient-to-b from-cred-purple/40 via-cred-elevated to-cred-black shadow-2xl shadow-cred-gold/25 sm:h-40 sm:w-40">
              {/* Avatar illustration */}
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full text-cred-cream/90"
                aria-hidden
              >
                <defs>
                  <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(232 213 181)" />
                    <stop offset="100%" stopColor="rgb(139 139 149)" />
                  </linearGradient>
                </defs>
                <circle cx="60" cy="44" r="22" fill="url(#avatarGrad)" opacity="0.9" />
                <ellipse cx="60" cy="108" rx="36" ry="28" fill="url(#avatarGrad)" opacity="0.85" />
              </svg>
              <span className="absolute bottom-3 font-display text-lg font-extrabold tracking-tight text-white">
                CR
              </span>
            </div>

            <span className="absolute -bottom-1 left-1/2 z-10 -translate-x-1/2 rounded-full bg-cred-teal px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cred-black shadow-lg">
              Verified
            </span>
          </div>

          <motion.p
            className="mt-8 font-display text-2xl font-bold text-white sm:text-3xl"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.3 }}
          >
            members-only
          </motion.p>
          <p className="mt-1 text-center text-sm text-cred-muted">
            club for the creditworthy
          </p>

          {/* Trust metrics row inside card */}
          <motion.div
            className="mt-6 flex w-full max-w-[240px] justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.4 }}
          >
            <div className="text-center">
              <p className="font-display text-lg font-bold text-cred-gold">12K</p>
              <p className="text-[10px] text-cred-muted">Coins</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="font-display text-lg font-bold text-white">810</p>
              <p className="text-[10px] text-cred-muted">Score</p>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <p className="font-display text-lg font-bold text-cred-teal">A+</p>
              <p className="text-[10px] text-cred-muted">Trust</p>
            </div>
          </motion.div>
        </div>

        <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 backdrop-blur-md">
          <FiUsers className="text-cred-gold" size={14} />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-cred-cream">
            15M+ members
          </span>
        </div>
        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-3 py-2 backdrop-blur-md">
          <FiShield className="text-cred-teal" size={16} />
          <span className="text-xs text-cred-cream">Verified trust</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="absolute -bottom-4 -left-4 z-10 hidden rounded-2xl border border-cred-gold/30 bg-cred-elevated p-4 shadow-xl sm:block"
      >
        <p className="font-display text-2xl font-bold text-white">810</p>
        <p className="text-xs text-cred-muted">Credit score</p>
      </motion.div>

      <div className="absolute -right-3 -top-3 -z-10 h-full w-full rounded-3xl border-2 border-cred-purple/25" />
    </div>
  )
}
