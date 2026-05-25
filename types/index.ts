export interface NavLink {
  label: string
  href: string
}

export interface Service {
  index: string
  name: string
  tags: string[]
}

export interface WorkItem {
  id: number
  type: 'image' | 'text'
  badge: string
  category: string
  title: string
  imageSrc?: string
  imageAlt?: string
  bg?: string
  tags?: string[]
  description?: string
  client?: string
  subtitle?: string
  isConfidential?: boolean
}

export interface ValueItem {
  icon: string
  title: string
  description: string
}

export interface WhyItem {
  number: string
  title: string
  description: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface BlogPost {
  number: string
  category: string
  date: string
  title: string
  excerpt: string
}

export interface ContactFormData {
  name: string
  phone: string
  email: string
  service: string
  message: string
}

export interface StatItem {
  number: string
  label: string
}
