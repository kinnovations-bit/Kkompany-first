import type { NavLink, Service, WorkItem, ValueItem, WhyItem, ProcessStep, BlogPost, StatItem } from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Why Us', href: '#whyus' },
  { label: 'Blog', href: '#blog' },
]

export const HERO_STATS: StatItem[] = [
  { number: '20+', label: 'Happy Clients' },
  { number: '50+', label: 'Projects Done' },
  { number: '10+', label: 'AI Solutions' },
  { number: '100%', label: 'Committed' },
]

export const TICKER_ITEMS = [
  'Digital Marketing', 'AI Solutions', 'Branding', 'Web Development',
  'Creative Media', 'Logo Design', 'SEO', 'Social Media',
  'Content Strategy', 'Hoarding Design',
]

export const KEYWORDS = ['IDEAS', 'STRATEGY', 'EXECUTION', 'GROWTH ↗']

export const SERVICES: Service[] = [
  { index: '01', name: 'Branding', tags: ['Strategy', 'Identity', 'Visual'] },
  { index: '02', name: 'Digital Marketing', tags: ['SEO', 'Ads', 'Social Media'] },
  { index: '03', name: 'Creative Media', tags: ['Video', 'Photo', 'Hoardings'] },
  { index: '04', name: 'Website Development', tags: ['React', 'Shopify', 'WordPress'] },
  { index: '05', name: 'Technology & AI', tags: ['AI Tools', 'UI/UX', 'Apps'] },
  { index: '06', name: 'Logo Creation', tags: ['Multiple Concepts', 'Brand Mark', 'Style Guide'] },
]

export const WORK_ITEMS: WorkItem[] = [
  {
    id: 1,
    type: 'image',
    badge: 'Full Service',
    category: 'Logo • Branding • Digital Marketing • Social Media',
    title: 'Revah Estates — Complete Brand & Marketing',
    imageSrc: '/images/revah-creative.jpg',
    imageAlt: 'Revah Estates Digital Marketing',
  },
  {
    id: 2,
    type: 'text',
    badge: 'Creative Design',
    category: 'Logo & Hoarding Design',
    title: 'Ram Reddy Developers',
    subtitle: 'Bayfront Villa Plots',
    bg: 'from-[#0d1117] to-[#1a1205]',
    tags: ['Logo Creation', 'Print Design', 'Hoardings'],
    client: 'RAM',
  },
  {
    id: 3,
    type: 'text',
    badge: 'Branding',
    category: 'Brand Identity & Logo',
    title: 'K Kompany',
    subtitle: 'Curating AI Digital',
    bg: 'from-[#0a0a0a] to-[#1a1a1a]',
    tags: ['Logo Design', 'Branding'],
    description: 'Complete brand identity — logo, visual language, and brand guidelines.',
  },
  {
    id: 4,
    type: 'image',
    badge: 'Logo Creation',
    category: 'Logo Design',
    title: 'Revah Estates — Logo & Brand Mark',
    imageSrc: '/images/revah-logo.jpg',
    imageAlt: 'Revah Estates Logo',
  },
  {
    id: 5,
    type: 'text',
    badge: 'Website Development',
    category: 'Website Development',
    title: 'Real Estate Platform',
    bg: 'from-[#0d1117] to-[#0a1520]',
    tags: ['UI/UX', 'Development', 'SEO'],
    description: 'A full-scale real estate website with property listings, lead capture, and seamless user experience.',
    isConfidential: true,
    client: 'WEB',
  },
  {
    id: 6,
    type: 'text',
    badge: 'Website Development',
    category: 'Website Development',
    title: 'Digital Agency Website',
    bg: 'from-[#0d1117] to-[#150a20]',
    tags: ['UI/UX', 'Development', 'Performance'],
    description: 'A high-performance agency website with portfolio showcase, service pages, and conversion-focused design.',
    isConfidential: true,
    client: 'WEB',
  },
]

export const VALUES: ValueItem[] = [
  { icon: 'eye', title: 'Transparency', description: 'Clear communication and honest reporting at every step of your journey with us.' },
  { icon: 'users', title: 'Collaboration', description: 'We work as an extension of your team. Your success is our success, always.' },
  { icon: 'trending-up', title: 'Results', description: 'Data-driven strategies that deliver measurable, real-world outcomes for your brand.' },
  { icon: 'zap', title: 'Growth', description: 'Sustainable, scalable growth strategies built for the long term. Always forward.' },
]

export const WHY_ITEMS: WhyItem[] = [
  { number: '01', title: 'AI-First Approach', description: 'We use cutting-edge AI tools to analyse data faster, target smarter, and deliver campaigns that consistently outperform traditional approaches.' },
  { number: '02', title: 'Logo Satisfaction Guaranteed', description: 'We deliver multiple unique logo concepts and revise until you absolutely love your brand identity. Your logo, your way.' },
  { number: '03', title: 'Full-Service Under One Roof', description: 'Logo, branding, digital marketing, websites — everything delivered with consistency and quality by one unified team.' },
  { number: '04', title: 'Chennai Roots, Global Reach', description: 'Based in Chennai with a global mindset — we understand local markets deeply while delivering world-class work for clients worldwide.' },
  { number: '05', title: 'Young, Hungry & Results-Driven', description: 'Fresh energy, bold ideas, and a burning desire to make every brand shine. We measure success by your growth, not vanity metrics.' },
]

export const PROCESS_STEPS: ProcessStep[] = [
  { number: '01', title: 'Research', description: 'Deep dive into your brand, market, and audience to build a bulletproof foundation.' },
  { number: '02', title: 'Strategise', description: 'Build a custom, data-backed roadmap aligned with your specific business goals.' },
  { number: '03', title: 'Execute', description: 'Launch campaigns and deploy strategies with precision, creativity, and care.' },
  { number: '04', title: 'Analyse', description: 'Monitor metrics in real-time and identify growth opportunities continuously.' },
  { number: '05', title: 'Optimise', description: 'Continuously improve based on data to maximise ROI and accelerate growth.' },
]

export const BLOG_POSTS: BlogPost[] = [
  { number: '01', category: 'AI & Marketing', date: 'May 2025', title: 'How AI is Changing Digital Marketing in 2025', excerpt: 'Artificial intelligence is no longer the future — it\'s the present. From predictive analytics to automated content creation, AI is reshaping how brands connect with audiences. The brands that embrace AI today will dominate their markets tomorrow.' },
  { number: '02', category: 'Branding', date: 'April 2025', title: 'Why Your Business Needs a Strong Brand Identity Before Spending on Ads', excerpt: 'Many businesses rush into running ads before building a solid brand identity — and wonder why results disappoint. A strong logo, consistent visuals, and a clear brand voice are the foundation of every successful campaign. Build the brand first. Then amplify it.' },
  { number: '03', category: 'Growth', date: 'March 2025', title: '5 Digital Marketing Strategies That Help Small Businesses Grow Fast', excerpt: 'Show up on social media consistently. Invest in SEO early. Tell your brand story authentically. Use targeted ads smartly. Track everything with data. These five strategies compound over time to deliver extraordinary, sustainable business growth.' },
]

export const TOOLS = [
  'Google Ads', 'Meta Ads', 'SEMrush', 'Ahrefs',
  'HubSpot', 'Analytics', 'ChatGPT', 'Figma', 'Shopify', 'Adobe',
]

export const CONTACT_INFO = {
  email: 'contactus@kkompany.in',
  phone1: '+91 93840 12342',
  phone2: '+91 93840 12343',
  website: 'www.kkompany.in',
  instagram: '@kkompany.official',
  whatsapp: 'https://wa.me/+919384012342',
  instagramUrl: 'https://instagram.com/kkompany.official',
}

export const SERVICES_OPTIONS = [
  'Digital Marketing', 'Branding', 'Creative Media',
  'Technology & AI', 'Website Development', 'Logo Creation',
]
