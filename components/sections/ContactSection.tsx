'use client'
import { useState, useRef, FormEvent } from 'react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CONTACT_INFO, SERVICES_OPTIONS } from '@/lib/constants'
import type { ContactFormData } from '@/types'
import toast from 'react-hot-toast'

// ── SANITIZE: strip all HTML/script tags and trim
function sanitize(str: string): string {
  return str
    .replace(/<[^>]*>/g, '')           // strip HTML tags
    .replace(/[<>'"`;]/g, '')          // strip dangerous chars
    .replace(/javascript:/gi, '')      // strip JS protocol
    .replace(/on\w+\s*=/gi, '')        // strip event handlers
    .trim()
    .slice(0, 2000)                    // hard max length
}

// ── VALIDATION RULES
const validators = {
  name: (v: string) => {
    if (!v.trim()) return 'Name is required'
    if (v.trim().length < 2) return 'Name must be at least 2 characters'
    if (v.trim().length > 100) return 'Name is too long'
    if (/\d/.test(v)) return 'Name should not contain numbers'
    if (/[<>'"`;]/.test(v)) return 'Name contains invalid characters'
    return ''
  },
  email: (v: string) => {
    if (!v.trim()) return 'Email is required'
    const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(v.trim())) return 'Please enter a valid email address'
    if (v.length > 254) return 'Email is too long'
    return ''
  },
  phone: (v: string) => {
    if (!v.trim()) return ''  // optional
    // Accept international formats: +91 98765 43210, 0044 7911 123456, (555) 123-4567 etc.
    const cleaned = v.replace(/[\s\-().+]/g, '')
    if (!/^\d{6,15}$/.test(cleaned)) return 'Please enter a valid phone number (e.g. +91 98765 43210)'
    return ''
  },
  service: (_v: string) => '',  // optional
  message: (v: string) => {
    if (!v.trim()) return 'Message is required'
    if (v.trim().length < 10) return 'Message must be at least 10 characters'
    if (v.trim().length > 2000) return 'Message is too long (max 2000 characters)'
    return ''
  },
}

// ── RATE LIMIT: max 3 submits per hour (client-side)
const RATE_KEY = 'kk_form_attempts'
const RATE_WINDOW = 60 * 60 * 1000  // 1 hour
const RATE_LIMIT = 3

function checkRateLimit(): { allowed: boolean; remaining: number } {
  try {
    const raw = sessionStorage.getItem(RATE_KEY)
    const now = Date.now()
    const attempts: number[] = raw ? JSON.parse(raw) : []
    const recent = attempts.filter(t => now - t < RATE_WINDOW)
    if (recent.length >= RATE_LIMIT) return { allowed: false, remaining: 0 }
    recent.push(now)
    sessionStorage.setItem(RATE_KEY, JSON.stringify(recent))
    return { allowed: true, remaining: RATE_LIMIT - recent.length }
  } catch {
    return { allowed: true, remaining: RATE_LIMIT }
  }
}

const contactDetails = [
  {
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    label: 'Email', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.09 1.18 2 2 0 012.09 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.12 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    label: 'Phone', value: `${CONTACT_INFO.phone1} / ${CONTACT_INFO.phone2}`, href: 'tel:+919384012342',
  },
  {
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
    label: 'Website', value: CONTACT_INFO.website, href: 'https://www.kkompany.in',
  },
  {
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
    label: 'Instagram', value: CONTACT_INFO.instagram, href: CONTACT_INFO.instagramUrl,
  },
]

type FormErrors = Partial<Record<keyof ContactFormData, string>>
type TouchedFields = Partial<Record<keyof ContactFormData, boolean>>

export function ContactSection() {
  const [form, setForm] = useState<ContactFormData>({
    name: '', phone: '', email: '', service: '', message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<TouchedFields>({})
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  // Honeypot ref — hidden field, bots fill it, humans don't
  const honeypotRef = useRef<HTMLInputElement>(null)
  // Submission token — prevent double submit
  const submittingRef = useRef(false)

  const validateField = (name: keyof ContactFormData, value: string): string => {
    return validators[name]?.(value) ?? ''
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    // Enforce max lengths
    const maxLengths: Record<string, number> = {
      name: 100, email: 254, phone: 25, message: 2000, service: 100,
    }
    const truncated = value.slice(0, maxLengths[name] ?? 500)
    setForm(prev => ({ ...prev, [name]: truncated }))
    // Validate on change if field was already touched
    if (touched[name as keyof ContactFormData]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name as keyof ContactFormData, truncated) }))
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validateField(name as keyof ContactFormData, value) }))
  }

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {}
    let valid = true
    ;(Object.keys(validators) as (keyof ContactFormData)[]).forEach(key => {
      const err = validateField(key, form[key])
      if (err) { newErrors[key] = err; valid = false }
    })
    setErrors(newErrors)
    setTouched({ name: true, email: true, phone: true, service: true, message: true })
    return valid
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Honeypot check — if filled, silently reject (bot)
    if (honeypotRef.current?.value) {
      toast.success("Message sent! We'll be in touch soon.")
      return
    }

    // Prevent double submission
    if (submittingRef.current) return
    submittingRef.current = true

    // Rate limit check
    const { allowed } = checkRateLimit()
    if (!allowed) {
      toast.error('Too many submissions. Please try again in an hour.')
      submittingRef.current = false
      return
    }

    // Full validation
    if (!validateAll()) {
      toast.error('Please fix the errors before submitting.')
      submittingRef.current = false
      return
    }

    setSending(true)
    try {
      // Sanitize all fields before sending
      const sanitized = {
        from_name: sanitize(form.name),
        from_email: sanitize(form.email),
        phone: sanitize(form.phone),
        service: sanitize(form.service),
        message: sanitize(form.message),
      }

      const emailjs = await import('@emailjs/browser')
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        sanitized,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )

      toast.success("Message sent! We'll be in touch soon. 🚀")
      setForm({ name: '', phone: '', email: '', service: '', message: '' })
      setErrors({})
      setTouched({})
      setSubmitted(true)
    } catch {
      toast.error('Something went wrong. Please email us directly at contactus@kkompany.in')
    } finally {
      setSending(false)
      submittingRef.current = false
    }
  }

  const inputBase = "bg-white border-[1.5px] rounded-[3px] px-4 py-[13px] text-ink font-jakarta text-[14px] outline-none w-full transition-colors duration-300 placeholder:text-black/20"
  const inputClass = (field: keyof ContactFormData) =>
    `${inputBase} ${errors[field] && touched[field] ? 'border-red-400 focus:border-red-500' : 'border-black/10 focus:border-orange'}`

  const isFormValid = !Object.values(errors).some(Boolean) &&
    form.name && form.email && form.message

  return (
    <section id="contact" className="bg-[#F5F0E8] px-[5%] py-[120px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

        {/* Left */}
        <RevealWrapper direction="left" className="lg:pr-20 lg:border-r border-black/10 lg:pb-0 pb-16">
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 className="font-extrabold leading-[1.03] tracking-[-0.5px] text-ink mb-4" style={{ fontSize: 'clamp(34px, 4.3vw, 52px)' }}>
            Let&apos;s Build<br />
            Something <em className="font-light font-serif not-italic text-orange">Great.</em>
          </h2>
          <p className="text-[15px] text-gray-500 leading-[1.85] font-light mb-9">
            Based in Chennai, working worldwide. Ready to take your brand to the next level? We&apos;d love to hear from you.
          </p>
          <div className="flex flex-col gap-[18px]">
            {contactDetails.map(det => (
              <div key={det.label} className="flex gap-[13px] items-start">
                <div className="w-9 h-9 border border-black/10 flex items-center justify-center text-orange flex-shrink-0 bg-white">
                  {det.icon}
                </div>
                <div>
                  <p className="text-[10px] text-gray-300 tracking-[1.5px] uppercase mb-[2px]">{det.label}</p>
                  <a href={det.href}
                    target={det.label === 'Instagram' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-[14px] font-semibold text-ink no-underline transition-colors hover:text-orange">
                    {det.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </RevealWrapper>

        {/* Right — Form */}
        <RevealWrapper direction="right" className="lg:pl-20">
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <div className="w-16 h-16 bg-orange rounded-full flex items-center justify-center mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h3 className="font-extrabold text-[28px] text-ink mb-3 tracking-[-0.3px]">Message Sent!</h3>
              <p className="text-[15px] text-gray-500 font-light max-w-[300px] leading-[1.8]">
                Thank you for reaching out. We&apos;ll get back to you within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 text-[13px] text-orange font-bold border-b border-orange pb-[1px] transition-all hover:gap-2"
              >
                Send another message →
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-[14px]" noValidate>

              {/* Honeypot — hidden from real users, bots fill this */}
              <input
                ref={honeypotRef}
                type="text"
                name="website_url"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute opacity-0 pointer-events-none h-0 w-0 overflow-hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                <div className="flex flex-col gap-[6px]">
                  <label className="text-[10px] text-gray-500 tracking-[1.5px] uppercase font-semibold">
                    Name <span className="text-orange">*</span>
                  </label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} onBlur={handleBlur}
                    placeholder="John Doe"
                    maxLength={100}
                    autoComplete="name"
                    className={inputClass('name')}
                  />
                  {errors.name && touched.name && (
                    <p className="text-[11px] text-red-500 mt-[2px]">⚠ {errors.name}</p>
                  )}
                </div>
                <div className="flex flex-col gap-[6px]">
                  <label className="text-[10px] text-gray-500 tracking-[1.5px] uppercase font-semibold">Phone</label>
                  <input
                    type="tel" name="phone" value={form.phone}
                    onChange={handleChange} onBlur={handleBlur}
                    placeholder="+91 98765 43210 or +1 555 123 4567"
                    maxLength={25}
                    autoComplete="tel"
                    className={inputClass('phone')}
                  />
                  <p className="text-[10px] text-gray-400 mt-[2px]">Include country code (e.g. +91, +1, +44)</p>
                  {errors.phone && touched.phone && (
                    <p className="text-[11px] text-red-500 mt-[2px]">⚠ {errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label className="text-[10px] text-gray-500 tracking-[1.5px] uppercase font-semibold">
                  Email <span className="text-orange">*</span>
                </label>
                <input
                  type="email" name="email" value={form.email}
                  onChange={handleChange} onBlur={handleBlur}
                  placeholder="hello@yourbrand.com"
                  maxLength={254}
                  autoComplete="email"
                  className={inputClass('email')}
                />
                {errors.email && touched.email && (
                  <p className="text-[11px] text-red-500 mt-[2px]">⚠ {errors.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-[6px]">
                <label className="text-[10px] text-gray-500 tracking-[1.5px] uppercase font-semibold">Service Required</label>
                <select
                  name="service" value={form.service}
                  onChange={handleChange} onBlur={handleBlur}
                  className={inputClass('service')}
                >
                  <option value="">Select a service...</option>
                  {SERVICES_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="flex flex-col gap-[6px]">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] text-gray-500 tracking-[1.5px] uppercase font-semibold">
                    Tell Us About Your Project <span className="text-orange">*</span>
                  </label>
                  <span className={`text-[10px] ${form.message.length > 1800 ? 'text-red-400' : 'text-gray-300'}`}>
                    {form.message.length}/2000
                  </span>
                </div>
                <textarea
                  name="message" value={form.message}
                  onChange={handleChange} onBlur={handleBlur}
                  placeholder="Share your vision, goals, and timeline..."
                  rows={5}
                  maxLength={2000}
                  className={`${inputClass('message')} resize-y min-h-[120px]`}
                />
                {errors.message && touched.message && (
                  <p className="text-[11px] text-red-500 mt-[2px]">⚠ {errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="bg-ink text-white py-[15px] font-bold text-[14px] rounded-[3px] transition-all duration-300 hover:bg-orange disabled:opacity-60 disabled:cursor-not-allowed tracking-[0.2px] w-full"
              >
                {sending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                    Sending...
                  </span>
                ) : 'Send Enquiry →'}
              </button>

              {!isFormValid && Object.values(touched).some(Boolean) && (
                <p className="text-[11px] text-gray-400 text-center">
                  Please fill all required fields correctly to submit.
                </p>
              )}
            </form>
          )}
        </RevealWrapper>
      </div>
    </section>
  )
}
