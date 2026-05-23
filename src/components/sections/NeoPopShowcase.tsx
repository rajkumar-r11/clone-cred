import { motion } from 'framer-motion'
import { entrance, entranceTransition } from '../../lib/motion'
import { Container } from '../ui/Container'
import { SectionAnimate } from '../ui/SectionAnimate'
import { SectionHeading } from '../ui/SectionHeading'
import { NeoButton } from '../ui/NeoButton'

export function NeoPopShowcase() {
  return (
    <section id="design" className="section-padding border-y border-white/5 bg-cred-surface">
      <Container>
        <SectionAnimate section="design">
          <SectionHeading
            eyebrow="NeoPOP design"
            title="bold, tactile, unmistakably premium"
            description="Glass surfaces, 3D buttons, and hard shadows — inspired by CRED's NeoPOP design language."
          />

          <div className="grid gap-6 md:grid-cols-3">
            <motion.div
              initial={entrance.initial}
              animate={entrance.animate}
              transition={entranceTransition()}
              className="glass-panel flex flex-col items-center justify-center rounded-2xl p-8 text-center"
            >
              <p className="mb-2 text-xs uppercase tracking-widest text-cred-muted">
                Glassmorphism
              </p>
              <p className="font-display text-xl font-bold text-white">
                Frosted layers
              </p>
              <p className="mt-2 text-sm text-cred-muted">
                Depth without clutter — blur, border, and subtle glow.
              </p>
            </motion.div>

            <motion.div
              initial={entrance.initial}
              animate={entrance.animate}
              transition={entranceTransition(0.08)}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-cred-cream bg-cred-elevated p-8 neopop-shadow"
            >
              <p className="mb-4 text-xs uppercase tracking-widest text-cred-muted">
                3D button
              </p>
              <NeoButton size="md" wip>
                Tap me
              </NeoButton>
              <p className="mt-4 text-sm text-cred-muted">
                Offset shadow that shifts on hover and press.
              </p>
            </motion.div>

            <motion.div
              initial={entrance.initial}
              animate={entrance.animate}
              transition={entranceTransition(0.16)}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border-2 border-cred-purple bg-gradient-to-br from-cred-purple/30 to-cred-black p-8 shadow-[8px_8px_0_0_#6b4ce6]"
            >
              <p className="mb-2 text-xs uppercase tracking-widest text-cred-accent">
                Premium card
              </p>
              <p className="font-display text-xl font-bold text-white">
                Bold shadows
              </p>
              <p className="mt-2 text-sm text-cred-muted">
                High-contrast edges and color blocks for Neo-pop energy.
              </p>
            </motion.div>
          </div>
        </SectionAnimate>
      </Container>
    </section>
  )
}
