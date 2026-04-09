const items = [
  '165 N Front St, Columbus, OH',
  'Mon-Sat: 10 AM - 6 PM',
  '165 N Front St, Columbus, OH',
  'Mon-Sat: 10 AM - 6 PM',
  '165 N Front St, Columbus, OH',
  'Mon-Sat: 10 AM - 6 PM',
]

function TickerContent() {
  return (
    <>
      {items.map((text, index) => (
        <span
          key={index}
          className="flex shrink-0 items-center gap-5 whitespace-nowrap text-body-lg text-brown"
        >
          <span>{text}</span>
          <span className="text-brown-50" aria-hidden="true">
            &#x2666;
          </span>
        </span>
      ))}
    </>
  )
}

export function Ticker() {
  return (
    <div className="w-full overflow-hidden border-y border-brown-15 bg-brown-5 py-6">
      <div className="marquee-track flex items-center gap-5">
        <TickerContent />
        {/* Duplicate for seamless loop */}
        <TickerContent />
      </div>
    </div>
  )
}
