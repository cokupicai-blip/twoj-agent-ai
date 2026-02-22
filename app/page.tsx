import Script from "next/script"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Portfolio } from "@/components/portfolio"
import { Process } from "@/components/process"
import { Pricing } from "@/components/pricing"
import { FAQ } from "@/components/faq"
import { ContactForm } from "@/components/contact-form"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        src="https://cdn.jsdelivr.net/npm/@typebot.io/js@0/dist/web.js'"
        strategy="afterInteractive"
        onLoad={() => {
          // @ts-ignore
          if (window.Typebot) {
            window.Typebot.initStandard({ typebot: "my-typebot-g23txxj" });
          }
        }}
      />
      <Navbar />
      <Hero />
      <Stats />
      <Portfolio />
      <Process />
      <Pricing />
      <FAQ />
      <ContactForm />
      <Footer />
    </main>
  )
}
