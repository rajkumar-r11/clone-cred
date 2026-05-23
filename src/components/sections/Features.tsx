import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import { features } from '../../data/sections'
import { Container } from '../ui/Container'
import { SectionAnimate } from '../ui/SectionAnimate'
import { SectionHeading } from '../ui/SectionHeading'
import { GlassCard } from '../ui/GlassCard'

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const Icon = feature.icon

  return (
    <GlassCard delay={index * 0.08} className="h-full" wip>
      <div
        className={`mb-5 inline-flex rounded-xl bg-gradient-to-br p-3 ${feature.accent}`}
      >
        <Icon className="text-2xl text-cred-cream" />
      </div>
      <h3 className="font-display text-lg font-bold text-white">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cred-muted">
        {feature.description}
      </p>
    </GlassCard>
  )
}

export function Features() {
  return (
    <section id="features" className="section-padding">
      <Container>
        <SectionAnimate section="features">
          <SectionHeading
            eyebrow="Features"
            title="everything the creditworthy need"
            description="Bill payments, rewards, credit insights, UPI, coins, and cashback — unified in one premium app."
          />

          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </div>

          <div className="md:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={16}
              slidesPerView={1.15}
              pagination={{ clickable: true }}
              className="features-swiper pb-12!"
            >
              {features.map((feature, i) => (
                <SwiperSlide key={feature.title}>
                  <FeatureCard feature={feature} index={i} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </SectionAnimate>
      </Container>
    </section>
  )
}
