const items = [
  '916 Somerset St 2nd flr, Watchung, NJ 07069',
  'Tues–Fri: 9 AM – 7 PM · Sat: 9 AM – 5 PM',
  '916 Somerset St 2nd flr, Watchung, NJ 07069',
  'Tues–Fri: 9 AM – 7 PM · Sat: 9 AM – 5 PM',
  '916 Somerset St 2nd flr, Watchung, NJ 07069',
  'Tues–Fri: 9 AM – 7 PM · Sat: 9 AM – 5 PM',
]

function TickerContent() {
  return (
    <>
      {items.map((text, index) => (
        <span
          key={index}
          className="flex shrink-0 items-center gap-5 whitespace-nowrap text-body-lg text-primary"
        >
          <span>{text}</span>
          <span className="text-secondary" aria-hidden="true">
            &#x2666;
          </span>
        </span>
      ))}
    </>
  )
}

export function Ticker() {
  return (
    <div className="w-full overflow-hidden border-y border-border bg-muted py-6">
      <div className="marquee-track flex items-center gap-5">
        <TickerContent />
        {/* Duplicate for seamless loop */}
        <TickerContent />
      </div>
    </div>
  )
}
