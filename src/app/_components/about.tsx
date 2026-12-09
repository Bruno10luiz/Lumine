import Image from "next/image";
import about1Img from "../../../public/fachada-vet.webp";
import about2Img from "../../../public/agendar-consulta.webp";
import { Check, MapPin } from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { WhatsAppLink } from "./whatsapp-link";

export function About() {
  return (
    <section id="about" className="overflow-hidden bg-brand-cream py-20 md:py-24">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative" data-aos="fade-left">
            <div className="relative h-[400px] w-full overflow-hidden rounded-3xl">
              <Image
                src={about1Img}
                alt="Foto Fachada da clínica"
                fill
                quality={100}
                className="object-cover duration-700 hover:scale-105"
                priority
              />
            </div>

            <div className="absolute bottom-4 right-4 h-40 w-40 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
              <Image
                src={about2Img}
                alt="Foto de cachorro 2"
                fill
                quality={100}
                priority
                data-aos="fade-down"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2
              className="text-3xl font-semibold tracking-tight text-brand-teal md:text-4xl"
              data-aos="fade-right"
            >
              SOBRE NÓS
            </h2>
            <p className="leading-relaxed text-foreground/80" data-aos="fade-right">
              Na Lúmine, nosso compromisso é com a saúde e o bem-estar do seu pet.
              Contamos com uma equipe de médicos veterinários qualificados e uma
              estrutura moderna para oferecer assistência de qualidade, desde
              consultas de rotina até internações 24h. Nosso objetivo é
              proporcionar um atendimento humanizado e eficiente, garantindo o
              melhor cuidado para o seu companheiro.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3" data-aos="fade-right">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                Atendimento humanizado e personalizado.
              </li>
              <li className="flex items-start gap-3" data-aos="fade-left">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                Uso de tecnologia e inovação para diagnósticos e tratamentos.
              </li>
              <li className="flex items-start gap-3" data-aos="fade-right">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                Ambiente seguro e acolhedor para os pets e seus tutores.
              </li>
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WhatsAppLink
                data-aos="fade-left"
                href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-xl bg-brand-whatsapp px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-whatsapp/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-whatsapp focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream"
              >
                <WhatsappLogo className="h-5 w-5 text-white" />
                Contato via Whatsapp
              </WhatsAppLink>
              <a
                data-aos="fade-left"
                href="#endereco"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-brand-teal/20 bg-white px-4 py-2.5 text-sm font-medium text-brand-teal shadow-sm transition-colors hover:border-brand-teal/40 hover:bg-brand-teal/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream"
              >
                <MapPin className="h-5 w-5" />
                Visite-nos e conheça nossa clínica!
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
