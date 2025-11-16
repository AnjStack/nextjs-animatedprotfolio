import Hero from "@/components/Hero"
import Projects from "@/components/Projects"
import About from "@/components/About"
import Contact from "@/components/Contact"
import BackgroundEffect from "@/components/Background-effect"


export default function Home() {
  return (
    <main className="min-h-screen">
      <BackgroundEffect />
      <div className="container mx-auto px-4 relative z-10">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </div>
    </main>
  )
}