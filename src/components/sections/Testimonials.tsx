import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { FaApple, FaGooglePlay, FaStar } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { stats, testimonials } from '../../data/sections'
import { useSectionReplay } from '../../context/ScrollContext'
import { entrance, entranceTransition } from '../../lib/motion'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { Container } from '../ui/Container'
import { SectionAnimate } from '../ui/SectionAnimate'
import { SectionHeading } from '../ui/SectionHeading'
import { GlassCard } from '../ui/GlassCard'

function RatingBadge({
  store,
  rating,
  icon,
  delay = 0,
}: {
  store: string
  rating: string
  icon: ReactNode
  delay?: number
}) {
  return (
    <motion.div
      initial={entrance.initial}
      animate={entrance.animate}
      transition={entranceTransition(delay)}
      whileHover={{ y: -4 }}
      className="glass-panel flex items-center gap-4 rounded-2xl px-6 py-5"
    >
      <div className="text-3xl text-cred-cream">{icon}</div>
      <div>
        <p className="text-xs uppercase tracking-wider text-cred-muted">{store}</p>
        <div className="flex items-center gap-2">
          <span className="font-display text-2xl font-bold text-white">{rating}</span>
          <div className="flex gap-0.5 text-cred-gold">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={12} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Testimonials() {
  const replay = useSectionReplay('reviews')

  return (
    <section id="reviews" className="section-padding">
      <Container>
        <SectionAnimate section="reviews">
          <SectionHeading
            eyebrow="Social proof"
            title="loved by millions of members"
            description="Top-rated on app stores with a community built on trust and premium experiences."
          />

          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            <RatingBadge
              store="App Store"
              rating="4.8"
              icon={<FaApple />}
            />
            <RatingBadge
              store="Play Store"
              rating="4.7"
              icon={<FaGooglePlay />}
              delay={0.1}
            />
          </div>

          <div className="mb-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
                label={stat.label}
                replayKey={replay}
              />
            ))}
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="testimonials-swiper pb-14!"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.author}>
                <GlassCard delay={i * 0.05} className="h-full">
                  <div className="mb-4 flex gap-1 text-cred-gold">
                    {[...Array(5)].map((_, j) => (
                      <FaStar key={j} size={14} />
                    ))}
                  </div>
                  <p className="text-base leading-relaxed text-cred-cream/90">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display font-semibold text-white">{t.author}</p>
                    <p className="text-sm text-cred-muted">{t.role}</p>
                  </div>
                </GlassCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </SectionAnimate>
      </Container>
    </section>
  )
}
