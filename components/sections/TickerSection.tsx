import { TICKER_ITEMS } from '@/lib/constants'

export function TickerSection() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="py-[14px] overflow-hidden border-t border-black/10 border-b border-black/6 bg-[#F5F0E8]">
      <div className="ticker-track flex">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-[14px] px-[30px] text-[12px] text-ink font-semibold tracking-[0.5px] whitespace-nowrap flex-shrink-0">
            {item}
            <span className="text-orange text-[8px] opacity-60">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
