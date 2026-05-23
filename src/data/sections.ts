import type { IconType } from 'react-icons'
import {
  FiCreditCard,
  FiGift,
  FiTrendingUp,
  FiSmartphone,
  FiAward,
  FiDollarSign,
  FiLock,
  FiShield,
  FiDatabase,
} from 'react-icons/fi'

export const trustPoints = [
  'Exclusivity for high-intent, creditworthy members only',
  'Premium experiences — not loud, not cluttered, unmistakably CRED',
  'Trust-first: transparent rewards, secure rails, data protection',
  'A community that celebrates paying bills on time',
]

export const navLinks = [
  { label: 'About', href: '#trust' },
  { label: 'Features', href: '#features' },
  { label: 'Design', href: '#design' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Security', href: '#security' },
]

export const features: {
  title: string
  description: string
  icon: IconType
  accent: string
}[] = [
  {
    title: 'Credit card bill payments',
    description:
      'Pay all your credit card bills in one place with reminders, rewards, and zero hassle.',
    icon: FiCreditCard,
    accent: 'from-cred-purple/30 to-cred-purple/5',
  },
  {
    title: 'Rewards',
    description:
      'Unlock exclusive brand rewards, curated drops, and member-only experiences.',
    icon: FiGift,
    accent: 'from-cred-pink/30 to-cred-pink/5',
  },
  {
    title: 'Credit score tracking',
    description:
      'Monitor your credit health with insights designed for the creditworthy.',
    icon: FiTrendingUp,
    accent: 'from-cred-teal/30 to-cred-teal/5',
  },
  {
    title: 'UPI payments',
    description:
      'Fast, secure UPI for everyday spends — built for speed and simplicity.',
    icon: FiSmartphone,
    accent: 'from-cred-gold/30 to-cred-gold/5',
  },
  {
    title: 'CRED Coins',
    description:
      'Earn coins on every action and redeem them for premium perks.',
    icon: FiAward,
    accent: 'from-cred-accent/30 to-cred-accent/5',
  },
  {
    title: 'Cashback',
    description:
      'Real cashback on bills and partner spends — no fine print tricks.',
    icon: FiDollarSign,
    accent: 'from-cred-purple/20 to-cred-pink/5',
  },
]

export const securityItems = [
  {
    title: 'Bank-grade encryption',
    description:
      'Your data is protected with industry-standard encryption at rest and in transit.',
    icon: FiLock,
  },
  {
    title: 'Secure payments',
    description:
      'Every transaction is monitored and secured through trusted payment rails.',
    icon: FiShield,
  },
  {
    title: 'Data protection',
    description:
      'We follow strict privacy practices so your financial life stays yours.',
    icon: FiDatabase,
  },
]

export const stats = [
  { value: 15, suffix: 'M+', label: 'Trusted members' },
  { value: 4.8, suffix: '', label: 'App Store rating', decimals: 1 },
  { value: 4.7, suffix: '', label: 'Play Store rating', decimals: 1 },
  { value: 99.9, suffix: '%', label: 'Payment success', decimals: 1 },
]

export const testimonials = [
  {
    quote:
      'Finally an app that treats creditworthy people like adults. Bills, rewards, everything in one premium experience.',
    author: 'Priya S.',
    role: 'Member since 2021',
  },
  {
    quote:
      'The design alone feels exclusive. Payments are instant and the rewards actually matter.',
    author: 'Arjun M.',
    role: 'Member since 2020',
  },
  {
    quote:
      'Credit score insights and bill reminders changed how I manage money. Worth every second.',
    author: 'Neha K.',
    role: 'Member since 2022',
  },
]

export const footerLinks = {
  company: [
    { label: 'About', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Security', href: '#security' },
  ],
}
