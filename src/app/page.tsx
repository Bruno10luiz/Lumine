"use client"
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "./_components/hero";
import { About } from "./_components/about";
import { Services } from "./_components/services";
import { Footer } from "./_components/footer";
import { Team } from "./_components/team";
import { Address } from "./_components/address";
import { Navigator } from "./_components/navigator";
import { Contact } from "./_components/contact"

export default function Home() {
  return (
    <main>
      <Navigator />
      <Hero />
      <About />
      <Services />
      <Team />
      <Address />
      <Contact />
      <Footer />
      <a
        href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-whatsapp text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-brand-whatsapp/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal"
      >
        <WhatsappLogo className="h-7 w-7" weight="fill" />
      </a>
    </main>
  );
}
