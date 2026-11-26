"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Scissors,
  Cat,
  Syringe,
  Ambulance,
  Hospital,
  Microscope,
} from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react";

const services = [
  {
    title: "Consulta Veterinária",
    description:
      "Cuidamos da saúde do seu pet com atenção e carinho! Nossos veterinários especializados realizam consultas completas, orientando sobre prevenção, diagnóstico e tratamento para garantir o bem-estar do seu animal. Agende uma consulta e proporcione mais qualidade de vida ao seu companheiro!",
    icon: <Cat />,
    linkText:
      "Olá, vi no site sobre Consulta veterinária e gostaria de mais informações.",
  },
  {
    title: "Cirurgia",
    description:
      "Realizamos procedimentos cirúrgicos com segurança e tecnologia avançada. Nossa equipe especializada garante todo o cuidado necessário antes, durante e após a cirurgia, proporcionando o melhor para a saúde e recuperação do seu pet.",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre Consulta veterinária e gostaria de mais informações.",
  },
  {
    title: "Emergência",
    description:
      "Estamos prontos para atender seu pet em qualquer situação de urgência! Nossa equipe especializada oferece atendimento rápido e cuidadoso, garantindo o melhor suporte para a saúde e bem-estar do seu animal. Em caso de emergência, entre em contato imediatamente!",
    icon: <Ambulance />,
    linkText:
      "Olá, vi no site sobre Banho e tosa e gostaria de mais informações.",
  },
  {
    title: "Internação 24 Horas",
    description:
      "Oferecemos internação 24 horas para garantir o cuidado e a recuperação do seu pet em um ambiente seguro e confortável. Nosso espaço possui internação humanizada, com aromaterapia, cromoterapia e musicoterapia, afim de deixar seu pet o mais confortável possível.",
    icon: <Hospital />,
    linkText:
      "Olá, vi no site sobre Consulta veterinária e gostaria de mais informações.",
  },
  {
    title: "Vacinação e Farmácia",
    description:
      "Conte com nossa farmácia veterinária para encontrar os medicamentos e produtos essenciais para a saúde do seu pet. Além disso, realizamos a vacinação com segurança e qualidade, protegendo seu animal contra diversas doenças. Cuide de quem sempre está ao seu lado!",
    icon: <Syringe />,
    linkText: "Olá, vi no site sobre Táxi Pet e gostaria de mais informações.",
  },
  {
    title: "Exames de Imagem e Laboratoriais",
    description:
      "Disponibilizamos exames de imagem e laboratoriais para um diagnóstico rápido e preciso. Com equipamentos modernos e uma equipe especializada. Na Vet+ oferecemos serviços de ultrassonografia, ecocardiograma, eletrocardiograma, radiografia, endoscopia e colonoscopia. Garantimos o melhor cuidado para a saúde do seu pet.",
    icon: <Microscope />,
    linkText:
      "Olá, vi no site sobre Hotel para pets e gostaria de mais informações.",
  },
];

const arrowClass =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-brand-teal shadow-md transition-colors hover:bg-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal";

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 },
    },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section id="services" className="bg-brand-teal py-20 md:py-24">
      <div className="container">
        <h2
          className="mb-10 text-3xl font-semibold tracking-tight text-white md:mb-12 md:text-4xl"
          data-aos="fade-down"
        >
          Nossos Serviços
        </h2>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex" data-aos="fade-up">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-[0_0_100%] px-3 lg:flex-[0_0_calc(100%/3)]"
                >
                  <article className="flex h-full flex-col rounded-2xl bg-white p-6 text-foreground shadow-sm">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-terracotta/15 text-brand-terracotta [&_svg]:h-6 [&_svg]:w-6">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-brand-teal">
                      {item.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/75">
                      {item.description}
                    </p>

                    <div className="mt-6 border-t border-border pt-4">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações sobre ${item.title}.`}
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-brand-whatsapp transition-colors hover:bg-brand-whatsapp/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-whatsapp"
                      >
                        <WhatsappLogo className="h-5 w-5" />
                        Entrar em contato
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Serviço anterior"
            className={`${arrowClass} absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2`}
            onClick={scrollPrev}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Próximo serviço"
            className={`${arrowClass} absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2`}
            onClick={scrollNext}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
