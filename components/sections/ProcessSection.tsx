'use client'
import { useState } from 'react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PROCESS_STEPS } from '@/lib/constants'

const icons = [
  // Search
  <svg key="search" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  // Edit
  <svg key="edit" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  // Play
  <svg key="play" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
  // BarChart
  <svg key="bar" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  // Zap
  <svg key="zap" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
]

export function ProcessSection() {
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section id="process" className="bg-[#F5F0E8] px-[5%] py-[120px]">
      <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
        <RevealWrapper>
          <SectionLabel>How We Work</SectionLabel>
          <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink" style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}>
            Our Proven <em className="font-light font-serif not-italic text-orange">Process</em>
          </h2>
        </RevealWrapper>
        <RevealWrapper direction="right">
          <p className="text-[15px] text-gray-500 max-w-[280px] leading-[1.8] font-light">
            A structured approach that delivers consistent, outstanding results every single time.
          </p>
        </RevealWrapper>
      </div>

      <RevealWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-[1.5px] border-black/10">
          {PROCESS_STEPS.map((step, i) => (
            <div
              key={step.number}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`p-9 border-r-[1.5px] border-black/10 last:border-r-0 transition-colors duration-300 cursor-default ${hovered === i ? 'bg-ink' : 'bg-transparent'}`}
            >
              <span className={`font-serif text-[11px] tracking-[2px] mb-6 block transition-colors duration-300 ${hovered === i ? 'text-orange' : 'text-gray-300'}`}>
                — {step.number}
              </span>
              <div className={`mb-4 transition-colors duration-300 ${hovered === i ? 'text-orange' : 'text-ink/25'}`}>
                {icons[i]}
              </div>
              <div className={`font-extrabold text-[16px] mb-[9px] tracking-[-0.1px] transition-colors duration-300 ${hovered === i ? 'text-white' : 'text-ink'}`}>
                {step.title}
              </div>
              <p className={`text-[13px] leading-[1.7] font-light transition-colors duration-300 ${hovered === i ? 'text-white/45' : 'text-gray-500'}`}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </section>
  )
}
