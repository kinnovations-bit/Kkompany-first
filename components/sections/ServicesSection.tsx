import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { SERVICES } from '@/lib/constants'

export function ServicesSection() {
  return (
    <section id="services" className="bg-[#EDE8DF] px-[5%] py-[120px]">
      <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
        <RevealWrapper>
          <SectionLabel>What We Do</SectionLabel>
          <h2
            className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink"
            style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}
          >
            Everything your brand<br />
            needs to{' '}
            <em className="font-light font-serif not-italic text-orange">thrive</em>
          </h2>
        </RevealWrapper>
        <RevealWrapper direction="right">
          <p className="text-[15px] text-gray-500 max-w-[300px] leading-[1.8] font-light">
            Full-service digital agency powered by AI and human creativity — serving clients worldwide from Chennai.
          </p>
        </RevealWrapper>
      </div>

      <RevealWrapper>
        <div className="border-t-[1.5px] border-black/10">
          {SERVICES.map((svc) => (
            <div
              key={svc.index}
              className="border-b-[1.5px] border-black/10 grid grid-cols-[60px_1fr_auto] items-center gap-7 py-[26px] transition-all duration-300 hover:pl-4 group relative overflow-hidden cursor-default"
            >
              {/* Orange underline on hover */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[400ms]" />

              <span className="font-serif italic text-[13px] text-gray-300">{svc.index}</span>

              <span
                className="font-extrabold tracking-[-0.5px] text-ink transition-colors duration-300 group-hover:text-orange"
                style={{ fontSize: 'clamp(22px, 3.2vw, 42px)' }}
              >
                {svc.name}
              </span>

              <div className="hidden sm:flex gap-2 flex-wrap">
                {svc.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-[11px] text-gray-500 border border-black/6 px-3 py-1 bg-white tracking-[0.3px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </section>
  )
}
