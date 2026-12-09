import lumineLogo from "../../../public/Lumine-logo2.webp";
import Image from "next/image";
import { InstagramLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { WhatsAppLink } from "./whatsapp-link";

const socialClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal-soft";

export function Footer() {
  return (
    <footer className="bg-brand-teal-soft py-16 text-white">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <a
              href="/"
              className="mb-6 inline-flex rounded-2xl bg-white px-5 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.22)] ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal-soft"
            >
              <Image
                src={lumineLogo}
                alt="Logo Vet Mais"
                className="h-16 w-auto"
                style={{ width: "auto", height: "4rem" }}
              />
            </a>
            <p className="mb-4 font-semibold">
              Cuidando do seu melhor amigo com amor e dedicação.
            </p>
            <p className="mb-1 text-sm leading-relaxed text-white/85">
              Estamos abertos todos os dias da semana, inclusive feriados
            </p>
            <p className="mb-6 text-sm text-white/85">das 08h às 20h</p>

            <WhatsAppLink
              href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl bg-brand-whatsapp px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-whatsapp/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal-soft"
            >
              Contato via WhatsApp
            </WhatsAppLink>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contatos</h3>
            <div className="space-y-2 text-sm leading-relaxed text-white/85">
              <p>Fixo: (34) 3234-4952</p>
              <p>Celular: (34) 9 9631-0107</p>
              <p>Avenida Oscarina Cunha Chaves, 343 - Patrimônio - Uberlândia | MG</p>
              <p className="border-t border-white/20 pt-4">
                R.T. M.V. Aline Vieira Fernandes Ferreira - CRMV 23171/MG
              </p>
              <p>Sthefany Lara Sousa - CRMV 23257/MG</p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Redes sociais</h3>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/lumineclinicavet/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={socialClass}
              >
                <InstagramLogo className="h-6 w-6" />
              </a>
              <WhatsAppLink
                href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={socialClass}
              >
                <WhatsappLogo className="h-6 w-6" />
              </WhatsAppLink>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-6">
          <a
            href="/politica-de-privacidade"
            className="rounded-sm text-sm text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal-soft"
          >
            Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
