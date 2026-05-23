import { motion, useReducedMotion } from 'framer-motion'
import { FiAward, FiCreditCard, FiStar } from 'react-icons/fi'

const floats = [
  {
    label: 'Rewards unlocked',
    icon: FiAward,
    x: '6%',
    y: '22%',
    delay: 0,
    rotate: -5,
    duration: 7.2,
    floatY: 18,
    floatX: 6,
  },
  {
    label: '₹2,400 cashback',
    icon: FiCreditCard,
    x: '78%',
    y: '18%',
    delay: 0.4,
    rotate: 6,
    duration: 8.4,
    floatY: 14,
    floatX: 8,
  },
  {
    label: 'Credit score 810',
    icon: FiStar,
    x: '82%',
    y: '58%',
    delay: 0.8,
    rotate: -3,
    duration: 7.8,
    floatY: 16,
    floatX: 5,
  },
  {
    label: 'CRED coins · 12K',
    icon: FiAward,
    x: '10%',
    y: '62%',
    delay: 1.2,
    rotate: 4,
    duration: 9,
    floatY: 12,
    floatX: 7,
  },
]

const smoothEase = [0.45, 0.05, 0.55, 0.95] as const

function FloatingCard({
  item,
  reducedMotion,
}: {
  item: (typeof floats)[0]
  reducedMotion: boolean
}) {
  const Icon = item.icon

  const floatTransition = reducedMotion
    ? undefined
    : {
        y: {
          duration: item.duration,
          repeat: Infinity,
          ease: smoothEase,
          delay: item.delay,
        },
        x: {
          duration: item.duration * 1.15,
          repeat: Infinity,
          ease: smoothEase,
          delay: item.delay + 0.3,
        },
        rotate: {
          duration: item.duration * 1.3,
          repeat: Infinity,
          ease: smoothEase,
          delay: item.delay + 0.15,
        },
      }

  return (
    <motion.div
      className="absolute z-[2] hidden will-change-transform lg:block"
      style={{ left: item.x, top: item.y }}
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: reducedMotion
          ? 0
          : [0, -item.floatY, 0, item.floatY * 0.45, 0],
        x: reducedMotion ? 0 : [0, item.floatX, 0, -item.floatX * 0.6, 0],
        rotate: reducedMotion
          ? item.rotate
          : [
              item.rotate,
              item.rotate + 2.5,
              item.rotate,
              item.rotate - 1.5,
              item.rotate,
            ],
      }}
      transition={{
        opacity: { duration: 0.8, delay: 0.5 + item.delay * 0.2, ease: smoothEase },
        scale: { duration: 0.8, delay: 0.5 + item.delay * 0.2, ease: smoothEase },
        ...floatTransition,
      }}
    >
      <div className="glass-panel flex items-center gap-2.5 rounded-xl border border-white/15 px-4 py-3 shadow-lg shadow-black/40 backdrop-blur-xl">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cred-gold/20 text-cred-gold">
          <Icon size={16} />
        </span>
        <span className="whitespace-nowrap text-xs font-medium text-cred-cream">
          {item.label}
        </span>
      </div>
    </motion.div>
  )
}

export function HeroFloating() {
  const reducedMotion = useReducedMotion()

  return (
    <>
      <motion.div
        className="absolute left-[12%] top-[18%] z-[1] h-72 w-72 rounded-full bg-cred-purple/20 blur-[110px] will-change-transform"
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: smoothEase,
        }}
      />
      <motion.div
        className="absolute right-[8%] top-[28%] z-[1] h-64 w-64 rounded-full bg-cred-gold/15 blur-[100px] will-change-transform"
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.18, 1], opacity: [0.25, 0.45, 0.25] }
        }
        transition={{
          duration: 9.5,
          repeat: Infinity,
          ease: smoothEase,
          delay: 1.5,
        }}
      />
      <motion.div
        className="absolute bottom-[20%] left-[40%] z-[1] h-48 w-48 rounded-full bg-cred-teal/10 blur-[80px] will-change-transform"
        animate={
          reducedMotion
            ? undefined
            : { scale: [1, 1.1, 1], x: [0, 20, 0] }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: smoothEase,
          delay: 0.8,
        }}
      />

      {floats.map((item) => (
        <FloatingCard
          key={item.label}
          item={item}
          reducedMotion={!!reducedMotion}
        />
      ))}
    </>
  )
}
