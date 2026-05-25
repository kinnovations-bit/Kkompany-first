import Image from 'next/image'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { VALUES } from '@/lib/constants'

const valueIcons: Record<string, React.ReactNode> = {
  eye: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  users: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>,
  'trending-up': <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  zap: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
}

// Logo strip items
const logoItems = [
  { type: 'image', src: '/images/logo.jpg', alt: 'K Kompany' },
  { type: 'image', src: '/images/revah-logo.jpg', alt: 'Revah Estates' },
  { type: 'text', name: 'Ram Reddy', sub: 'Developers' },
  { type: 'coming' },
  { type: 'image', src: '/images/logo.jpg', alt: 'K Kompany' },
  { type: 'image', src: '/images/revah-logo.jpg', alt: 'Revah Estates' },
  { type: 'text', name: 'Ram Reddy', sub: 'Developers' },
  { type: 'coming' },
  { type: 'image', src: '/images/logo.jpg', alt: 'K Kompany' },
  { type: 'image', src: '/images/revah-logo.jpg', alt: 'Revah Estates' },
  { type: 'text', name: 'Ram Reddy', sub: 'Developers' },
  { type: 'coming' },
]

export function ClientsSection() {
  return (
    <section id="clients" className="bg-white px-[5%] py-[120px]">
      <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
        <RevealWrapper>
          <SectionLabel>Our Clients</SectionLabel>
          <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink" style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}>
            Partners in <em className="font-light font-serif not-italic text-orange">Growth.</em><br />
            Committed to Impact.
          </h2>
        </RevealWrapper>
        <a href="#contact" className="bg-ink text-white px-8 py-[14px] font-bold text-[13.5px] rounded-[4px] transition-all duration-300 hover:bg-orange hover:-translate-y-px no-underline">
          Work With Us →
        </a>
      </div>

      {/* Values grid */}
      <RevealWrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-[1.5px] border-black/10 mb-16">
          {VALUES.map(val => (
            <div
              key={val.title}
              className="p-9 border-r-[1.5px] border-black/10 last:border-r-0 relative overflow-hidden group transition-colors duration-300 hover:bg-[#F5F0E8] cursor-default"
            >
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-orange scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[450ms]" />
              <div className="w-9 h-9 border border-black/10 flex items-center justify-center text-orange mb-[14px]">
                {valueIcons[val.icon]}
              </div>
              <div className="font-extrabold text-[15px] mb-2 text-ink">{val.title}</div>
              <p className="text-[13px] text-gray-500 leading-[1.7] font-light">{val.description}</p>
            </div>
          ))}
        </div>
      </RevealWrapper>

      {/* Logo strip */}
      <RevealWrapper>
        <div className="overflow-hidden py-8 border-t border-black/10 border-b border-black/10">
          <div className="logo-strip-track flex gap-[44px]">
            {logoItems.map((item, i) => (
              <div key={i} className="flex-shrink-0 flex items-center gap-[44px]">
                {item.type === 'image' && item.src && (
                  <Image
                    src={item.src}
                    alt={item.alt || ''}
                    width={88}
                    height={44}
                    className="h-[44px] w-auto object-contain grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-400"
                    style={{ borderRadius: item.src.includes('logo.jpg') ? '4px' : undefined }}
                  />
                )}
                {item.type === 'text' && (
                  <div className="flex flex-col items-start opacity-45 hover:opacity-100 transition-opacity duration-300 cursor-default">
                    <span className="font-black text-[15px] text-ink tracking-[-0.3px] leading-[1.1] whitespace-nowrap">{item.name}</span>
                    <span className="font-medium text-[9px] text-gray-500 tracking-[1.5px] uppercase whitespace-nowrap">{item.sub}</span>
                  </div>
                )}
                {item.type === 'coming' && (
                  <div className="flex items-center gap-[7px] opacity-38 cursor-default">
                    <span className="w-[7px] h-[7px] bg-orange rounded-full blink-dot" />
                    <span className="font-bold text-[11px] text-gray-500 tracking-[2px] uppercase whitespace-nowrap">Coming Soon</span>
                  </div>
                )}
                {i < logoItems.length - 1 && (
                  <div className="w-px h-[30px] bg-black/10 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </RevealWrapper>
    </section>
  )
}
