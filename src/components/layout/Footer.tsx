import { FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { footerLinks } from '../../data/sections'
import { Container } from '../ui/Container'
import { NeoButton } from '../ui/NeoButton'
import { WipLink } from '../ui/WipHint'

const social = [
  { icon: FaTwitter, label: 'Twitter' },
  { icon: FaInstagram, label: 'Instagram' },
  { icon: FaLinkedinIn, label: 'LinkedIn' },
]

function FooterLink({
  label,
  href,
}: {
  label: string
  href: string
}) {
  const isPlaceholder = href === '#'

  if (isPlaceholder) {
    return (
      <WipLink className="text-sm text-cred-cream/80 transition-colors hover:text-white">
        {label}
      </WipLink>
    )
  }

  return (
    <a
      href={href}
      className="text-sm text-cred-cream/80 transition-colors hover:text-white"
    >
      {label}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="section-padding border-t border-white/5">
      <Container>
        <div className="mb-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-cred-elevated p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              join the creditworthy
            </h3>
            <p className="mt-2 max-w-md text-cred-muted">
              Download the app and unlock a members-only club built for trust,
              rewards, and premium fintech.
            </p>
          </div>
          <NeoButton wip>Download app</NeoButton>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-extrabold text-white">CRED</p>
            <p className="mt-3 text-sm text-cred-muted">
              CRED-inspired portfolio clone. Not affiliated with CRED.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-cred-muted">
              Company
            </p>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <FooterLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-cred-muted">
              Legal
            </p>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <FooterLink label={link.label} href={link.href} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-cred-muted">
              Social
            </p>
            <div className="flex gap-3">
              {social.map(({ icon: Icon, label }) => (
                <WipLink key={label} className="inline-flex">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cred-cream transition-colors hover:border-cred-gold/50 hover:text-cred-gold"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </span>
                </WipLink>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 border-t border-white/5 pt-6 text-center text-xs text-cred-muted">
          © {new Date().getFullYear()} CRED Clone — Educational project. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}
