import { securityItems } from '../../data/sections'
import { Container } from '../ui/Container'
import { SectionAnimate } from '../ui/SectionAnimate'
import { SectionHeading } from '../ui/SectionHeading'
import { GlassCard } from '../ui/GlassCard'

export function Security() {
  return (
    <section id="security" className="section-padding border-t border-white/5 bg-cred-surface">
      <Container>
        <SectionAnimate section="security">
          <SectionHeading
            eyebrow="Security"
            title="your trust is non-negotiable"
            description="Encryption, secure payments, and data protection — woven into every interaction."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {securityItems.map((item, i) => {
              const Icon = item.icon
              return (
                <GlassCard key={item.title} delay={i * 0.1}>
                  <div className="mb-4 inline-flex rounded-xl bg-cred-teal/15 p-3">
                    <Icon className="text-2xl text-cred-teal" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cred-muted">
                    {item.description}
                  </p>
                </GlassCard>
              )
            })}
          </div>
        </SectionAnimate>
      </Container>
    </section>
  )
}
