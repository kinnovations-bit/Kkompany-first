import Image from 'next/image'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { WORK_ITEMS } from '@/lib/constants'
import type { WorkItem } from '@/types'

function TextCard({ item }: { item: WorkItem }) {
  return (
    <div className={`w-full h-[320px] p-11 flex flex-col justify-between bg-gradient-to-br ${item.bg} relative overflow-hidden`}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-orange to-transparent" />

      {/* Watermark */}
      {item.client && (
        <div className="absolute right-[-20px] bottom-[-40px] font-black text-[120px] text-white/[0.03] leading-none pointer-events-none select-none tracking-[-4px]">
          {item.client}
        </div>
      )}

      <div>
        <p className="text-[10px] text-orange tracking-[2.5px] uppercase font-bold mb-4">{item.category}</p>

        {item.isConfidential && (
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/8 px-3 py-[6px] mb-[18px]">
            <span className="text-[10px] text-white/40 tracking-[1.5px] uppercase">Confidential Client</span>
          </div>
        )}

        {item.imageSrc && (
          <div className="mb-4">
            <Image src={item.imageSrc} alt={item.imageAlt || ''} width={64} height={64} className="rounded-[8px] object-contain" />
          </div>
        )}

        <h3
          className="font-black text-white leading-[1.1] tracking-[-0.5px]"
          style={{ fontSize: 'clamp(22px, 2.8vw, 34px)' }}
        >
          {item.title}
        </h3>

        {item.subtitle && (
          <p className="font-serif italic text-[15px] text-white/40 font-light mt-[6px]">{item.subtitle}</p>
        )}
      </div>

      <div>
        {item.description && (
          <p className="text-[13px] text-white/30 font-light leading-[1.6] max-w-[260px] mb-3">{item.description}</p>
        )}
        {item.tags && (
          <div className="flex gap-2 flex-wrap">
            {item.tags.map(tag => (
              <span key={tag} className="text-[10px] text-white/50 border border-white/10 px-3 py-1 tracking-[0.5px]">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function ImageCard({ item }: { item: WorkItem }) {
  return (
    <div className="w-full overflow-hidden" style={{ background: item.imageSrc?.includes('revah-logo') ? '#fff' : undefined }}>
      <Image
        src={item.imageSrc!}
        alt={item.imageAlt || item.title}
        width={800}
        height={600}
        className="w-full h-auto object-contain block transition-transform duration-[800ms] ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:scale-[1.04]"
        style={{ objectFit: item.imageSrc?.includes('revah-creative') ? 'contain' : 'cover' }}
      />
    </div>
  )
}

export function WorkSection() {
  return (
    <section id="work" className="bg-ink px-[5%] py-[120px]">
      <div className="flex justify-between items-end mb-14 flex-wrap gap-6">
        <RevealWrapper>
          <SectionLabel light>Featured Work</SectionLabel>
          <h2
            className="font-extrabold leading-[1.03] tracking-[-0.5px] text-white"
            style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}
          >
            Brands We&apos;ve{' '}
            <em className="font-light font-serif not-italic text-orange">Transformed</em>
          </h2>
        </RevealWrapper>
        <a
          href="#contact"
          className="text-white/45 text-[13px] font-semibold no-underline border-b border-white/20 pb-[2px] transition-all duration-300 hover:text-orange hover:border-orange"
        >
          Start Your Project →
        </a>
      </div>

      <RevealWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WORK_ITEMS.map(item => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-[4px] cursor-pointer group"
            >
              {/* Badge */}
              <span className="absolute top-[14px] left-[14px] z-10 bg-black/60 backdrop-blur-[10px] border border-white/10 px-3 py-[5px] text-[10px] text-white/70 tracking-[1px]">
                {item.badge}
              </span>

              {/* Card content */}
              {item.type === 'image' ? (
                <ImageCard item={item} />
              ) : (
                <TextCard item={item} />
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[400ms]" />

              {/* Hover info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-[6px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[400ms]">
                <p className="text-[10px] text-orange tracking-[2px] uppercase mb-[5px]">{item.category}</p>
                <p className="font-extrabold text-[17px] text-white">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </section>
  )
}
