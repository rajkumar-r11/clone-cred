import { ScrollProvider } from './context/ScrollContext'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { AppPreview } from './components/sections/AppPreview'
import { Trust } from './components/sections/Trust'
import { Features } from './components/sections/Features'
import { NeoPopShowcase } from './components/sections/NeoPopShowcase'
import { Testimonials } from './components/sections/Testimonials'
import { Security } from './components/sections/Security'
import { Marquee } from './components/sections/Marquee'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Container } from './components/ui/Container'

function App() {
  return (
    <ScrollProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <section className="section-padding border-b border-white/5 bg-cred-black">
          <Container>
            <AppPreview />
          </Container>
        </section>
        <Marquee />
        <Trust />
        <Features />
        <NeoPopShowcase />
        <Testimonials />
        <Security />
      </main>
      <Footer />
    </ScrollProvider>
  )
}

export default App
