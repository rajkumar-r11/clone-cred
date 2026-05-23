const items = [
  'Bill payments',
  'Exclusive rewards',
  'Credit score',
  'UPI',
  'CRED Coins',
  'Cashback',
  'Members-only',
  'Bank-grade security',
]

export function Marquee() {
  const track = [...items, ...items]

  return (
    <div
      className="overflow-hidden border-y border-white/5 bg-cred-elevated py-3"
      data-scroll
    >
      <div className="marquee-track flex w-max gap-10">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-10 font-display text-sm font-semibold uppercase tracking-[0.2em] text-cred-muted"
          >
            {item}
            <span className="text-cred-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
