import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { About } from "@/components/about"
import { Portfolio } from "@/components/portfolio"
import { Services } from "@/components/services"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { FloatingActions } from "@/components/floating-actions"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Portfolio />
      <Services />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  )
}
