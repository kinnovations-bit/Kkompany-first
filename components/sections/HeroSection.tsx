'use client'
import { motion } from 'framer-motion'
import { HERO_STATS } from '@/lib/constants'

const lines = ['Innovating', 'to', 'Impact.', 'Always.']

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen bg-white grid grid-rows-[1fr_auto] pt-[88px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-end px-[5%]">
        {/* Left */}
        <div className="pb-20 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 mb-7"
          >
            <span className="w-[6px] h-[6px] bg-orange rounded-full blink-dot" />
            <span className="text-orange text-[11px] tracking-[3px] uppercase font-bold">
              AI-Powered Digital Agency &mdash; Chennai, India
            </span>
          </motion.div>

          <h1 className="font-black leading-[0.92] tracking-[-3px] text-ink" style={{ fontSize: 'clamp(56px, 8.5vw, 120px)' }}>
            {lines.map((line, i) => (
              <div key={line} className="block overflow-hidden">
                <motion.span
                  className={`block ${i === 2 ? 'text-orange' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.08 + i * 0.08 }}
                >
                  {line}
                </motion.span>
              </div>
            ))}
          </h1>
        </div>

        {/* Right — desktop only */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="hidden lg:flex flex-col justify-end pb-20 pl-16 border-l border-black/10"
        >
          <p className="text-[11px] text-gray-500 tracking-[2px] uppercase font-semibold mb-5">
            Growth-Driven Digital Marketers
          </p>
          <p className="text-[17px] text-gray-500 leading-[1.85] max-w-[380px] mb-9 font-light">
            We partner with <strong className="text-ink font-bold">driven founders and visionary companies</strong> to transform raw ideas into polished digital powerhouses — from Chennai to the world.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a href="#contact" className="bg-ink text-white px-8 py-[14px] font-bold text-[13.5px] rounded-[4px] transition-all duration-300 hover:bg-orange hover:-translate-y-px no-underline inline-flex items-center gap-2">
              Start a Project →
            </a>
            <a href="#work" className="text-ink px-7 py-[14px] font-semibold text-[13.5px] border-b border-b-ink transition-all duration-300 hover:text-orange hover:border-orange no-underline inline-flex items-center gap-2">
              See Our Work
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stats strip */}
      <div className="bg-ink grid grid-cols-2 md:grid-cols-4">
        {HERO_STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.08 }}
            className="py-7 px-[5%] border-r border-white/8 last:border-r-0 transition-colors duration-300 hover:bg-orange cursor-default"
          >
            <div className="font-black text-white leading-[1]" style={{ fontSize: 'clamp(36px, 4vw, 52px)' }}>
              {stat.number}
            </div>
            <div className="text-[10px] text-white/40 tracking-[1.5px] uppercase mt-[5px]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
