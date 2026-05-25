import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Cursor } from '@/components/ui/Cursor'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { HeroSection } from '@/components/sections/HeroSection'
import { TickerSection } from '@/components/sections/TickerSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { WhyUsSection } from '@/components/sections/WhyUsSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { WorkSection } from '@/components/sections/WorkSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { ClientsSection } from '@/components/sections/ClientsSection'
import { BlogSection } from '@/components/sections/BlogSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <HeroSection />
        <TickerSection />
        <AboutSection />
        <WhyUsSection />
        <ServicesSection />
        <WorkSection />
        <ProcessSection />
        <StatsSection />
        <ClientsSection />
        <BlogSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
