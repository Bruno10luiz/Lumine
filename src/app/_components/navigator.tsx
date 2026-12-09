"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import lumineLogo from "../../../public/Lumine-logo.webp";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Menu, X } from "lucide-react";
import { WhatsAppLink } from "./whatsapp-link";

const links = [
  { href: "/#about", label: "Sobre" },
  { href: "/#services", label: "Serviços" },
  { href: "/#endereco", label: "Localização" },
];

const whatsappHref =
  "https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações";

const whatsappClass =
  "inline-flex items-center gap-2 rounded-xl bg-brand-whatsapp px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-whatsapp/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-whatsapp focus-visible:ring-offset-2";

export function Navigator() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="container flex items-center justify-between gap-4 py-3">
        <a
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          <Image
            src={lumineLogo}
            alt="Logo Lumine"
            priority
            className="h-14 w-auto"
            style={{ width: "auto", height: "3.5rem" }}
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          <ul className="flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-sm font-medium text-foreground/80 transition-colors hover:text-brand-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <WhatsAppLink
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={whatsappClass}
          >
            <WhatsappLogo className="h-5 w-5 text-white" />
            Contato via WhatsApp
          </WhatsAppLink>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <WhatsAppLink
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={whatsappClass}
          >
            WhatsApp
            <WhatsappLogo className="h-5 w-5 text-white" />
          </WhatsAppLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-brand-teal transition-colors hover:bg-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-white md:hidden"
          aria-label="Principal"
        >
          <ul className="container flex flex-col gap-1 py-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-brand-cream hover:text-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
