import { motion } from 'framer-motion'
import { useState, type MouseEvent } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { navLinks } from '../../data/sections'
import { useScroll } from '../../context/ScrollContext'
import { NeoButton } from '../ui/NeoButton'
import { Container } from '../ui/Container'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollProgress, scrollTo } = useScroll()
  const scrolled = scrollProgress > 0.02

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    scrollTo(href)
    setOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed inset-x-0 top-0 z-50 overflow-visible transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-cred-black/90 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'border-b border-white/5 bg-cred-black/50 backdrop-blur-lg'
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between overflow-visible sm:h-20">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              scrollTo(0)
            }}
            className="font-display text-xl font-extrabold tracking-tight text-white"
          >
            CRED
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm text-cred-muted transition-colors hover:text-cred-cream"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden overflow-visible md:block">
            <NeoButton size="md" wip wipPlacement="bottom">
              Download app
            </NeoButton>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-cred-cream md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-t border-white/10 pb-6 md:hidden"
          >
            <ul className="flex flex-col gap-4 pt-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cred-muted hover:text-cred-cream"
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <NeoButton size="md" className="w-full" wip wipPlacement="bottom">
                Download app
              </NeoButton>
            </div>
          </motion.div>
        )}
      </Container>
    </motion.header>
  )
}
