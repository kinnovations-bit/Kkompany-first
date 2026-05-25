import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { BLOG_POSTS } from '@/lib/constants'

export function BlogSection() {
  return (
    <section id="blog" className="bg-[#EDE8DF] px-[5%] py-[120px]">
      <div className="flex justify-between items-end mb-12 flex-wrap gap-6">
        <RevealWrapper>
          <SectionLabel>Latest Articles</SectionLabel>
          <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink" style={{ fontSize: 'clamp(34px, 4.5vw, 56px)' }}>
            Expert Advice &amp;<br />
            <em className="font-light font-serif not-italic text-orange">Digital Insights</em>
          </h2>
        </RevealWrapper>
        <a href="#contact" className="text-ink text-[13.5px] font-semibold no-underline border-b-[1.5px] border-ink pb-[2px] transition-all duration-300 hover:text-orange hover:border-orange inline-flex items-center gap-2">
          Read All Articles →
        </a>
      </div>

      <RevealWrapper>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-black/10">
          {BLOG_POSTS.map(post => (
            <div
              key={post.number}
              className="bg-white p-8 transition-colors duration-[400ms] hover:bg-[#F5F0E8] cursor-pointer group"
            >
              {/* Big number watermark */}
              <div className="float-right font-serif italic text-[64px] text-ink/[0.04] leading-[1] ml-2 -mt-2 -mr-2 select-none">
                {post.number}
              </div>

              <span className="inline-block bg-orange text-white text-[10px] font-bold px-3 py-1 tracking-[0.8px] mb-4">
                {post.category}
              </span>
              <p className="text-[10px] text-gray-300 tracking-[1.5px] uppercase mb-[10px]">{post.date}</p>
              <h3 className="font-extrabold text-[18px] text-ink leading-[1.3] mb-3 tracking-[-0.1px]">
                {post.title}
              </h3>
              <p className="text-[13.5px] text-gray-500 leading-[1.8] font-light">{post.excerpt}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-[5px] text-orange text-[13px] font-bold mt-4 no-underline border-b border-orange pb-[1px] transition-all duration-300 group-hover:gap-[9px]"
              >
                Read More →
              </a>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </section>
  )
}
