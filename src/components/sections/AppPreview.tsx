import { motion } from 'framer-motion'
import { FiCreditCard, FiGift, FiTrendingUp } from 'react-icons/fi'

const phones = [
  {
    label: 'Bills',
    icon: FiCreditCard,
    accent: 'from-cred-purple/40 to-cred-purple/10',
    stat: '₹12,450',
    sub: 'Due in 3 days',
    bar: 72,
  },
  {
    label: 'Rewards',
    icon: FiGift,
    accent: 'from-cred-pink/40 to-cred-pink/10',
    stat: '2,400',
    sub: 'CRED coins earned',
    bar: 58,
  },
  {
    label: 'Score',
    icon: FiTrendingUp,
    accent: 'from-cred-teal/40 to-cred-teal/10',
    stat: '810',
    sub: 'Excellent credit',
    bar: 88,
  },
]

function PhoneMock({
  phone,
  index,
}: {
  phone: (typeof phones)[0]
  index: number
}) {
  const Icon = phone.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + index * 0.12, duration: 0.5 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`relative flex flex-col ${index === 1 ? 'z-10 scale-105 sm:scale-110' : 'scale-95 opacity-90'}`}
    >
      <div className="overflow-hidden rounded-[1.75rem] border-2 border-white/15 bg-cred-black shadow-xl shadow-black/50">
        {/* Status bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-cred-elevated">
          <span className="text-[10px] font-medium text-cred-muted">9:41</span>
          <div className="h-1.5 w-12 rounded-full bg-white/20" />
        </div>

        {/* App screen */}
        <div className="w-[140px] px-3 pb-4 sm:w-[168px]">
          <div
            className={`mb-3 flex items-center gap-2 rounded-xl bg-gradient-to-br p-2.5 ${phone.accent}`}
          >
            <Icon className="shrink-0 text-lg text-cred-cream" />
            <span className="font-display text-[11px] font-bold uppercase tracking-wide text-white">
              {phone.label}
            </span>
          </div>

          <p className="font-display text-2xl font-bold text-white">{phone.stat}</p>
          <p className="mt-0.5 text-[10px] text-cred-muted">{phone.sub}</p>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cred-gold to-cred-accent"
              initial={{ width: 0 }}
              animate={{ width: `${phone.bar}%` }}
              transition={{ delay: 1.4 + index * 0.15, duration: 0.8 }}
            />
          </div>

          <div className="mt-3 space-y-1.5">
            {[1, 2].map((row) => (
              <div
                key={row}
                className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1.5"
              >
                <div className="h-6 w-6 shrink-0 rounded-md bg-white/10" />
                <div className="min-w-0 flex-1">
                  <div className="h-1.5 w-16 rounded bg-white/20" />
                  <div className="mt-1 h-1 w-10 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Home indicator */}
        <div className="flex justify-center pb-2">
          <div className="h-1 w-10 rounded-full bg-white/25" />
        </div>
      </div>
    </motion.div>
  )
}

export function AppPreview() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cred-elevated/90 via-cred-surface/95 to-cred-black p-6 shadow-2xl shadow-cred-purple/25 backdrop-blur-sm sm:p-10">
      <div className="pointer-events-none absolute -left-20 top-0 h-40 w-40 rounded-full bg-cred-purple/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-32 w-32 rounded-full bg-cred-pink/20 blur-3xl" />

      <p className="relative mb-6 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-cred-gold">
        Premium app experience
      </p>

      <div className="relative flex items-end justify-center gap-3 sm:gap-5">
        {phones.map((phone, i) => (
          <PhoneMock key={phone.label} phone={phone} index={i} />
        ))}
      </div>

      <p className="relative mt-6 text-center text-xs text-cred-muted">
        Pay bills · Earn rewards · Track your credit score
      </p>
    </div>
  )
}
