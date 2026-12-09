import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Phone, Siren } from "lucide-react";
import catdogImg from "../../../public/catdog-home.webp";
import catImg from "../../../public/bg-hero.webp";
import Image from "next/image";
import { WhatsAppLink } from "./whatsapp-link";

const ctaClass =
  "flex w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-teal text-white">
      <div className="absolute inset-0 lg:hidden">
        <Image
          src={catdogImg}
          alt="Foto cachorro e gato"
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-brand-teal/55 md:hidden"></div>
      </div>

      <div className="container relative pb-16 pt-16 md:pb-0 md:pt-20 lg:pt-24">
        <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <h1
              className="text-4xl font-semibold leading-[1.12] tracking-tight md:text-5xl lg:text-6xl"
              data-aos="fade-down"
            >
              Clínica Veterinária em Uberlândia
            </h1>

            <p
              className="text-lg text-white/90 md:text-xl"
              data-aos="fade-down"
            >
              Atendimento Personalizado e de Qualidade
            </p>
            <p
              className="max-w-xl text-base leading-relaxed text-white/80"
              data-aos="fade-down"
            >
              Consultas • Cirurgias • Internação • Exames • Castrações • Raio X • Ultrassom
            </p>
            <div className="grid w-full max-w-sm grid-cols-1 gap-3">
              <a
                data-aos="fade-up"
                href="tel:+553432344952"
                target="_blank"
                className={`${ctaClass} bg-white text-brand-teal hover:bg-white/90`}
              >
                <Phone className="h-5 w-5" />
                LIGAR AGORA
              </a>

              <WhatsAppLink
                data-aos="fade-up"
                href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações"
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaClass} bg-brand-whatsapp text-white hover:bg-brand-whatsapp/90`}
              >
                <WhatsappLogo className="h-5 w-5" />
                FALAR NO WHATSAPP
              </WhatsAppLink>

              <a
                data-aos="fade-up"
                href="tel:+553432344952"
                target="_blank"
                className={`${ctaClass} bg-red-600 text-white hover:bg-red-700`}
              >
                <Siren className="h-5 w-5" />
                EMERGÊNCIA
              </a>
            </div>
            <a
              href="https://maps.app.goo.gl/56ysj3ahtctaD3Df6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal"
            >
              <h4 className="text-sm font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline">
                Avenida Oscarina Cunha Chaves, 343 - Patrimônio, Uberlândia, Minas Gerais
              </h4>
            </a>

            <div className="hidden w-28 lg:block">
              <Image
                src={catImg}
                alt="foto do gato"
                quality={100}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="relative hidden h-full min-h-[26rem] md:block lg:min-h-[32rem]">
            <Image
              src={catdogImg}
              alt="foto gato e cachorro"
              className="object-contain object-bottom"
              fill
              sizes="(max-width: 768px) 0vw, 50vw"
              quality={100}
              priority
            />
          </div>
        </article>
      </div>
    </section>
  );
}
