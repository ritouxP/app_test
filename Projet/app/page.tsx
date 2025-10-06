import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Demo from '@/components/Demo'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Demo />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  )
}

