'use client'
import { useState, useEffect } from 'react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { KEYWORDS } from '@/lib/constants'

export function AboutSection() {
  const [activeKw, setActiveKw] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveKw(prev => (prev + 1) % KEYWORDS.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="about" className="bg-[#F5F0E8] px-[5%] py-[120px] relative overflow-hidden">
      <div className="absolute right-[-20px] top-[-40px] font-serif text-[220px] font-light text-black/[0.03] leading-none pointer-events-none select-none">
        K
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left */}
        <RevealWrapper direction="left" className="lg:pr-20 lg:border-r border-black/10">
          <SectionLabel>Who We Are</SectionLabel>
          <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink mb-0" style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}>
            Born in Chennai.<br />
            <em className="font-light font-serif not-italic" style={{ color: '#FF4D00' }}>Built for the World.</em>
          </h2>
          <p className="text-[16px] text-ink/52 leading-[1.9] max-w-[480px] mt-5 mb-5 font-light">
            K Kompany is a new-age AI-powered digital marketing agency based in Chennai, India — working with brands across the globe. We combine human creativity with artificial intelligence to craft brands, campaigns, and digital experiences that don&apos;t just exist — they dominate.
          </p>
          <p className="text-[16px] text-ink/52 leading-[1.9] max-w-[480px] mb-9 font-light">
            We&apos;re not just another agency. We&apos;re your growth partner — obsessed with results, committed to quality, and relentless in our pursuit of excellence.
          </p>
          <a href="#contact" className="bg-ink text-white px-8 py-[14px] font-bold text-[13.5px] rounded-[4px] transition-all duration-300 hover:bg-orange hover:-translate-y-px no-underline inline-flex items-center gap-2">
            Let&apos;s Create Together →
          </a>
        </RevealWrapper>

        {/* Right */}
        <RevealWrapper direction="right" className="lg:pl-20 mt-14 lg:mt-0">
          <div className="border-[1.5px] border-black/10 p-11 bg-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-orange" />
            <p className="text-[10px] text-orange tracking-[2.5px] uppercase font-bold mb-4">Our Mission</p>
            <p className="font-serif italic leading-[1.5] mb-7 text-ink" style={{ fontSize: 'clamp(19px, 2.4vw, 26px)' }}>
              &ldquo;We don&apos;t just market brands &mdash; we build{' '}
              <strong className="font-sans not-italic font-black text-orange">digital legacies</strong>{' '}
              that outlast trends and outperform expectations.&rdquo;
            </p>
            <div className="border-t border-black/6">
              {KEYWORDS.map((kw, i) => (
                <div
                  key={kw}
                  className={`flex items-center justify-between py-3 border-b border-black/6 transition-all duration-300 ${activeKw === i ? 'pl-2' : ''}`}
                >
                  <span className={`font-extrabold tracking-[0.5px] transition-colors duration-300 ${activeKw === i ? 'text-orange' : 'text-ink/15'}`}
                    style={{ fontSize: 'clamp(13px, 1.8vw, 17px)' }}>
                    {kw}
                  </span>
                  <span className={`text-orange transition-opacity duration-300 ${activeKw === i ? 'opacity-100' : 'opacity-0'}`}>→</span>
                </div>
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
