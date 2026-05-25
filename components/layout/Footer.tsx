import Image from 'next/image'
import { CONTACT_INFO } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink pt-16 pb-6 px-[5%]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Image src="/images/logo.jpg" alt="K Kompany" width={44} height={44} className="rounded-[5px] object-contain" />
            <span className="font-black text-[16px] text-white">K Kompany</span>
          </div>
          <p className="text-[9px] text-orange tracking-[2.5px] uppercase mb-3">Curating AI Digital</p>
          <p className="text-[13px] text-white/25 leading-[1.8] max-w-[260px] mb-6 font-light">
            Building brands that don&apos;t just exist — they dominate. Powered by AI, driven by creativity. Chennai, India.
          </p>
          <div className="flex gap-2">
            <a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 border border-white/10 rounded-[4px] flex items-center justify-center text-white/30 transition-all duration-300 hover:border-orange hover:text-orange">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 border border-white/10 rounded-[4px] flex items-center justify-center text-white/30 transition-all duration-300 hover:border-orange hover:text-orange">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-[10px] text-white/20 tracking-[2.5px] uppercase mb-4">Services</h4>
          <ul className="flex flex-col gap-2.5 list-none">
            {['Digital Marketing','Branding','Creative Media','Technology & AI','Website Dev','Logo Creation'].map(s => (
              <li key={s}><a href="#services" className="text-white/30 text-[13px] font-light no-underline transition-colors hover:text-orange">{s}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-[10px] text-white/20 tracking-[2.5px] uppercase mb-4">Company</h4>
          <ul className="flex flex-col gap-2.5 list-none">
            {[['#about','About Us'],['#work','Our Work'],['#blog','Blog'],['#whyus','Why Us'],['#contact','Contact']].map(([href,label]) => (
              <li key={href}><a href={href} className="text-white/30 text-[13px] font-light no-underline transition-colors hover:text-orange">{label}</a></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[10px] text-white/20 tracking-[2.5px] uppercase mb-4">Contact</h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li><a href={`mailto:${CONTACT_INFO.email}`} className="text-white/30 text-[13px] font-light no-underline hover:text-orange transition-colors">{CONTACT_INFO.email}</a></li>
            <li><a href="tel:+919384012342" className="text-white/30 text-[13px] font-light no-underline hover:text-orange transition-colors">{CONTACT_INFO.phone1}</a></li>
            <li><a href="tel:+919384012343" className="text-white/30 text-[13px] font-light no-underline hover:text-orange transition-colors">{CONTACT_INFO.phone2}</a></li>
            <li><a href="https://www.kkompany.in" className="text-white/30 text-[13px] font-light no-underline hover:text-orange transition-colors">{CONTACT_INFO.website}</a></li>
            <li><a href={CONTACT_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white/30 text-[13px] font-light no-underline hover:text-orange transition-colors">{CONTACT_INFO.instagram}</a></li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center pt-5 border-t border-white/7 gap-2">
        <p className="text-[11px] text-white/18">© {year} <span className="text-orange">K Kompany</span>. All Rights Reserved. Curating AI Digital.</p>
        <p className="text-[11px] text-white/18">Built with <span className="text-orange">♥</span> &amp; AI</p>
      </div>
    </footer>
  )
}
