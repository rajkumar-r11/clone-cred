import { motion } from 'framer-motion'
import { FiChevronDown } from 'react-icons/fi'
import { useScroll } from '../../context/ScrollContext'
import { NeoButton } from '../ui/NeoButton'
import { Container } from '../ui/Container'
import { HeroVideo } from './HeroVideo'
import { HeroFloating } from './HeroFloating'

export function Hero() {
  const { scrollTo } = useScroll()

  return (
    <section
      id="hero"
      className="relative flex h-screen min-h-[640px] max-h-[1200px] flex-col justify-center overflow-hidden"
    >
      <HeroVideo />
      <HeroFloating />

      <Container className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-24 pt-24 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.3em] text-cred-gold sm:text-sm"
        >
          a members-only club
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl font-display text-[2.75rem] font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-8xl"
        >
          not everyone
          <br />
          gets in.{' '}
          <span className="text-gradient-gold">you did.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-cred-muted sm:text-xl"
        >
          A premium fintech experience for the creditworthy — pay bills, earn
          rewards, and unlock exclusivity built on trust.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-5"
        >
          <NeoButton wip className="cta-premium min-w-[200px]">
            Download CRED
          </NeoButton>
          <NeoButton
            variant="outline"
            size="md"
            type="button"
            onClick={() => scrollTo('#trust')}
            className="min-w-[200px]"
          >
            Learn more
          </NeoButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8 text-xs text-cred-muted sm:text-sm"
        >
          {[
            { color: 'bg-cred-teal', text: 'Bank-grade security' },
            { color: 'bg-cred-gold', text: '15M+ trusted members' },
            { color: 'bg-cred-purple', text: '4.8★ App Store' },
          ].map((item) => (
            <span key={item.text} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${item.color}`} />
              {item.text}
            </span>
          ))}
        </motion.div>
      </Container>

      <motion.button
        type="button"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          y: { delay: 1.4, duration: 2, repeat: Infinity },
        }}
        onClick={() => scrollTo('#trust')}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-cred-muted transition-colors hover:text-cred-cream"
        aria-label="Scroll to about section"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <FiChevronDown size={22} />
      </motion.button>
    </section>
  )
}
