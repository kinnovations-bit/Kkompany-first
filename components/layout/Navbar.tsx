'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/utils/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [darkNav, setDarkNav] = useState(false)
  const [mobOpen, setMobOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const darkSections = ['work', 'cta']
      let onDark = false
      darkSections.forEach(id => {
        const el = document.getElementById(id)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= 88 && r.bottom >= 88) onDark = true
      })
      setDarkNav(onDark)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMobLink = () => {
    setMobOpen(false)
    document.body.style.overflow = ''
  }

  const openMob = () => {
    setMobOpen(true)
    document.body.style.overflow = 'hidden'
  }

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-[1000] h-[88px] px-[5%] flex items-center justify-between transition-all duration-300',
          scrolled && (darkNav
            ? 'bg-ink/97 backdrop-blur-2xl border-b border-white/7'
            : 'bg-white/97 backdrop-blur-2xl border-b border-black/6')
        )}
      >
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-4 no-underline group">
          <Image
            src="/images/logo.jpg"
            alt="K Kompany"
            width={82}
            height={82}
            className="rounded-[6px] object-contain"
            priority
          />
          <div className="flex flex-col leading-[1.2]">
            <span className={cn(
              'font-black text-[22px] tracking-[-0.5px] transition-colors duration-300',
              darkNav ? 'text-white' : 'text-ink'
            )}>
              K Kompany
            </span>
            <span className="text-orange text-[10px] tracking-[2.5px] uppercase font-bold mt-[1px]">
              Curating AI Digital
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex gap-7 list-none">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  'text-[13px] font-medium no-underline transition-colors duration-300',
                  darkNav ? 'text-white/45 hover:text-white' : 'text-gray-500 hover:text-ink'
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden lg:block bg-orange text-white px-6 py-[10px] text-[13px] font-bold rounded-[4px] transition-all duration-300 hover:bg-ink hover:-translate-y-px no-underline"
          >
            Start a Project
          </a>
          <button
            onClick={openMob}
            className="lg:hidden flex flex-col gap-[5px] p-1 bg-transparent border-none"
            aria-label="Open menu"
          >
            <span className={cn('block w-[22px] h-[1.5px] transition-colors', darkNav ? 'bg-white' : 'bg-ink')} />
            <span className={cn('block w-[22px] h-[1.5px] transition-colors', darkNav ? 'bg-white' : 'bg-ink')} />
            <span className={cn('block w-[22px] h-[1.5px] transition-colors', darkNav ? 'bg-white' : 'bg-ink')} />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 bg-ink z-[999] flex flex-col justify-center items-start pl-[8%] gap-1"
          >
            <button
              onClick={handleMobLink}
              className="absolute top-6 right-[5%] bg-transparent border-none text-white text-[26px] font-light"
              aria-label="Close menu"
            >
              ✕
            </button>
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={handleMobLink}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 + 0.1 }}
                className="text-[48px] font-black text-white/20 no-underline transition-colors duration-300 hover:text-white tracking-[-1.5px] leading-[1.15]"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={handleMobLink}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 bg-orange text-white px-8 py-3 text-[15px] font-bold rounded-[4px] no-underline"
            >
              Start a Project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
