import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { trustPoints } from '../../data/sections'
import { Container } from '../ui/Container'
import { SectionAnimate } from '../ui/SectionAnimate'
import { TrustVisual } from './TrustVisual'

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
}

export function Trust() {
  return (
    <section
      id="trust"
      className="section-padding border-t border-white/5 bg-cred-surface"
      aria-label="About and trust"
    >
      <Container>
        <SectionAnimate section="trust">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Text — left on desktop */}
            <div className="order-2 lg:order-1">
              <motion.p
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cred-gold"
              >
                Members-only club
              </motion.p>

              <motion.h2
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                built on{' '}
                <span className="text-gradient-gold">trust</span>, designed for{' '}
                <span className="text-gradient-gold">exclusivity</span>
              </motion.h2>

              <motion.p
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.16 }}
                className="mt-5 text-base leading-relaxed text-cred-muted sm:text-lg"
              >
                CRED is a members-only ecosystem for the creditworthy. Every
                experience is crafted to feel premium — transparent rewards,
                secure payments, and a community that values financial discipline.
              </motion.p>

              <ul className="mt-8 space-y-4">
                {trustPoints.map((item, i) => (
                  <motion.li
                    key={item}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cred-gold/15 text-cred-gold">
                      <FiCheck size={14} />
                    </span>
                    <span className="text-sm leading-relaxed text-cred-cream/90 sm:text-base">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-10 flex flex-wrap gap-6 border-t border-white/10 pt-8"
              >
                <div>
                  <p className="font-display text-2xl font-bold text-white">99.9%</p>
                  <p className="text-xs text-cred-muted">Payment success</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white">15M+</p>
                  <p className="text-xs text-cred-muted">Members</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-white">4.8★</p>
                  <p className="text-xs text-cred-muted">App rating</p>
                </div>
              </motion.div>
            </div>

            {/* Image / visual — right on desktop */}
            <motion.div
              initial={{ opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 lg:order-2"
              data-scroll
              data-scroll-speed="0.06"
            >
              <TrustVisual />
            </motion.div>
          </div>
        </SectionAnimate>
      </Container>
    </section>
  )
}
