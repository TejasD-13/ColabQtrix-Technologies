import Navbar from '@/components/Navbar/Navbar'
import Hero from '@/components/Hero/Hero'
import Services from '@/components/Services/Services'
import About from '@/components/About/About'
import Founder from '@/components/Founder/Founder'
import Solutions from '@/components/Solutions/Solutions'
import Testimonials from '@/components/Testimonials/Testimonials'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Founder />
        <Solutions />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
