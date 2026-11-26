"use client"
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "./_components/hero";
import { About } from "./_components/about";
import { Services } from "./_components/services";
import { Footer } from "./_components/footer";
import { Team } from "./_components/team";
import { Address } from "./_components/address";
import { Navigator } from "./_components/navigator";
import { Contact } from "./_components/contact"

function WhatsappFloat() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <a
      href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="whatsapp-float inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-whatsapp text-white shadow-lg hover:bg-brand-whatsapp/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal"
    >
      <WhatsappLogo className="h-7 w-7" weight="fill" />
    </a>,
    document.body
  );
}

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
      <WhatsappFloat />
    </main>
  );
}
