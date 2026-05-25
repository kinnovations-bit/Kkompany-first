import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import '@/styles/globals.css'
import { Toaster } from 'react-hot-toast'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://kkompany.in'),
  title: 'K Kompany | Curating AI Digital — Chennai',
  description: 'K Kompany is an AI-powered digital marketing agency based in Chennai, India. We specialize in branding, digital marketing, logo creation, website development, and creative media for brands worldwide.',
  keywords: ['digital marketing agency Chennai', 'AI marketing', 'branding agency India', 'logo design Chennai', 'website development', 'K Kompany', 'social media marketing'],
  authors: [{ name: 'K Kompany' }],
  creator: 'K Kompany',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://kkompany.in',
    title: 'K Kompany | Curating AI Digital',
    description: 'AI-powered digital marketing agency based in Chennai — serving brands worldwide.',
    siteName: 'K Kompany',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'K Kompany' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'K Kompany | Curating AI Digital',
    description: 'AI-powered digital marketing agency based in Chennai — serving brands worldwide.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`} style={{ colorScheme: 'light' }}>
      <body className="bg-white text-ink antialiased">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: { background: '#1C1C1E', color: '#fff', fontFamily: 'var(--font-jakarta)' },
            success: { iconTheme: { primary: '#FF4D00', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  )
}
