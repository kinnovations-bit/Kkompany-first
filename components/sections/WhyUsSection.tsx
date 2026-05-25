import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { WHY_ITEMS, TOOLS } from '@/lib/constants'

export function WhyUsSection() {
  return (
    <section id="whyus" className="bg-white px-[5%] py-[120px]">
      <RevealWrapper>
        <SectionLabel>Why K Kompany</SectionLabel>
        <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink" style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}>
          Why Brands Choose <em className="font-light font-serif not-italic text-orange">Us</em>
        </h2>
      </RevealWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mt-14">
        {/* Left — reasons */}
        <RevealWrapper direction="left" className="lg:pr-20 lg:border-r border-black/10">
          {WHY_ITEMS.map(item => (
            <div
              key={item.number}
              className="grid grid-cols-[52px_1fr] py-[22px] border-b border-black/6 last:border-none transition-all duration-300 hover:pl-2 group"
            >
              <span className="font-serif font-bold text-[28px] text-orange opacity-20 leading-none group-hover:opacity-70 transition-opacity duration-300">
                {item.number}
              </span>
              <div>
                <div className="font-extrabold text-[16px] mb-[6px] text-ink tracking-[-0.1px]">{item.title}</div>
                <div className="text-[13px] text-gray-500 leading-[1.75] font-light">{item.description}</div>
              </div>
            </div>
          ))}
        </RevealWrapper>

        {/* Right — CTA card */}
        <RevealWrapper direction="right" className="lg:pl-20 mt-14 lg:mt-0">
          <div className="sticky top-24">
            <div className="flex items-center gap-2 text-[10px] text-orange tracking-[2.5px] uppercase font-bold mb-[18px]">
              <span className="block w-4 h-[1.5px] bg-orange" />
              Get Started Today
            </div>
            <h3 className="font-extrabold leading-[1.08] tracking-[-0.3px] text-ink mb-4" style={{ fontSize: 'clamp(26px, 3vw, 38px)' }}>
              Your vision +<br />our expertise =<br />
              <em className="font-light font-serif not-italic text-orange">extraordinary</em>
            </h3>
            <p className="text-[14px] text-gray-500 leading-[1.85] mb-8 font-light">
              Ready to take your brand to the next level? Let&apos;s talk about what&apos;s possible when AI meets creativity.
            </p>
            <a href="#contact" className="bg-ink text-white px-8 py-[14px] font-bold text-[13.5px] rounded-[4px] transition-all duration-300 hover:bg-orange hover:-translate-y-px no-underline inline-flex items-center gap-2">
              Start a Conversation →
            </a>

            <div className="pt-6 border-t border-black/6 mt-6">
              <p className="text-[10px] text-gray-300 tracking-[2px] uppercase mb-3">Tools &amp; Platforms We Use</p>
              <div className="flex flex-wrap gap-[7px]">
                {TOOLS.map(tool => (
                  <span
                    key={tool}
                    className="bg-[#F5F0E8] border border-black/6 px-3 py-[5px] text-[11px] text-gray-500 font-semibold tracking-[0.3px] transition-all duration-300 hover:bg-orange hover:text-white hover:border-orange cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
