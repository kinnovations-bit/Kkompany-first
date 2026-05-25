import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { HERO_STATS } from '@/lib/constants'

export function StatsSection() {
  return (
    <div id="stats" className="bg-orange">
      <RevealWrapper>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="py-[52px] px-[5%] border-r border-white/20 last:border-r-0 text-center transition-colors duration-300 hover:bg-orange2 cursor-default"
            >
              <div className="font-black text-white leading-[1]" style={{ fontSize: 'clamp(44px, 6vw, 72px)' }}>
                {stat.number}
              </div>
              <div className="text-[11px] text-white/65 tracking-[2px] uppercase mt-2 font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </div>
  )
}
