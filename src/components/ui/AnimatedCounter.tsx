import { useAnimatedCounter } from '../../hooks/useAnimatedCounter'

export function AnimatedCounter({
  value,
  suffix = '',
  decimals = 0,
  label,
  replayKey = 0,
}: {
  value: number
  suffix?: string
  decimals?: number
  label: string
  replayKey?: number
}) {
  const { ref, display } = useAnimatedCounter(value, { decimals, replayKey })

  return (
    <div className="text-center">
      <p className="font-display text-4xl font-bold text-white sm:text-5xl">
        <span ref={ref}>{display}</span>
        {suffix && <span className="text-gradient-gold">{suffix}</span>}
      </p>
      <p className="mt-2 text-sm text-cred-muted">{label}</p>
    </div>
  )
}
