import { RevealWrapper } from '@/components/ui/RevealWrapper'

export function CtaSection() {
  return (
    <section id="cta" className="bg-orange px-[5%] py-[120px] text-center relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute font-black text-white/[0.06] whitespace-nowrap top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
        style={{ fontSize: 'clamp(120px, 18vw, 280px)', letterSpacing: '-8px' }}>
        GROW
      </div>

      <div className="relative z-10">
        <RevealWrapper>
          <div className="flex items-center justify-center gap-2 mb-5 text-[10.5px] font-bold tracking-[3px] uppercase text-white/70">
            <span className="block w-5 h-px bg-white/50" />
            Ready to Grow
            <span className="block w-5 h-px bg-white/50" />
          </div>

          <h2
            className="font-black text-white leading-[0.96] tracking-[-2.5px] max-w-[820px] mx-auto mb-5"
            style={{ fontSize: 'clamp(40px, 6.5vw, 88px)' }}
          >
            Your vision + our expertise<br />
            = <em className="font-light font-serif not-italic">extraordinary</em> results.
          </h2>

          <p className="text-[17px] text-white/72 max-w-[440px] mx-auto mb-12 leading-[1.8] font-light">
            Let&apos;s talk about how K Kompany can transform your brand and accelerate your growth — from Chennai to the world.
          </p>

          <div className="flex gap-[14px] justify-center flex-wrap">
            <a
              href="#contact"
              className="bg-white text-orange px-10 py-[16px] font-extrabold text-[15px] rounded-[4px] transition-all duration-300 hover:bg-ink hover:text-white hover:-translate-y-[2px] no-underline inline-flex items-center gap-2"
            >
              Start a Project →
            </a>
            <a
              href="tel:+919384012342"
              className="bg-transparent text-white px-9 py-[16px] font-semibold text-[15px] rounded-[4px] border-[1.5px] border-white/40 transition-all duration-300 hover:border-white hover:bg-white/10 no-underline inline-flex items-center gap-2"
            >
              +91 93840 12342
            </a>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
