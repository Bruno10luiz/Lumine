"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  Ambulance,
  Cat,
  ChevronLeft,
  ChevronRight,
  Hospital,
  Microscope,
  Scissors,
  Syringe,
} from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { WhatsAppLink } from "./whatsapp-link";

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

const controlClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-brand-teal shadow-md transition-colors hover:bg-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal";

export function Services() {
  const hold = useRef({ pointer: false, hover: false, focus: false });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selected, setSelected] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    breakpoints: {
      "(min-width: 768px)": { align: "start" },
    },
  });

  const syncPaused = useCallback(() => {
    const state = hold.current;
    setPaused(state.pointer || state.hover || state.focus);
  }, []);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReducedMotion(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    const onPointerDown = () => {
      hold.current.pointer = true;
      syncPaused();
    };
    const onPointerUp = () => {
      hold.current.pointer = false;
      syncPaused();
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("pointerDown", onPointerDown);
    emblaApi.on("pointerUp", onPointerUp);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("pointerDown", onPointerDown);
      emblaApi.off("pointerUp", onPointerUp);
    };
  }, [emblaApi, syncPaused]);

  useEffect(() => {
    if (!emblaApi || paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 8000);

    return () => window.clearInterval(timer);
  }, [emblaApi, paused, reducedMotion, selected]);

  return (
    <section id="services" className="overflow-x-hidden bg-brand-teal py-20 md:py-24">
      <div className="container">
        <div className="mb-6 flex flex-col gap-5 md:mb-8 md:flex-row md:items-end md:justify-between">
          <h2
            className="text-3xl font-semibold tracking-tight text-white md:text-4xl"
            data-aos="fade-down"
          >
            Nossos Serviços
          </h2>

          <div className="flex items-center justify-center gap-2 md:justify-end">
            <button
              type="button"
              className={controlClass}
              aria-label="Serviço anterior"
              onClick={scrollPrev}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center" role="group" aria-label="Serviços">
              {services.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className="inline-flex h-9 w-7 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label={`Mostrar ${item.title}`}
                  aria-current={selected === index ? "true" : undefined}
                  onClick={() => emblaApi?.scrollTo(index)}
                >
                  <span
                    className={`block rounded-full transition-all ${
                      selected === index
                        ? "h-2.5 w-5 bg-white"
                        : "h-2 w-2 bg-white/45"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              className={controlClass}
              aria-label="Próximo serviço"
              onClick={scrollNext}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className="cursor-grab active:cursor-grabbing"
          onPointerEnter={(event) => {
            if (event.pointerType !== "mouse") return;
            hold.current.hover = true;
            syncPaused();
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            hold.current.hover = false;
            syncPaused();
          }}
          onFocus={() => {
            hold.current.focus = true;
            syncPaused();
          }}
          onBlur={(event) => {
            if (event.currentTarget.contains(event.relatedTarget)) return;
            hold.current.focus = false;
            syncPaused();
          }}
        >
          <p className="sr-only" aria-live="polite">
            {services[selected]?.title}. {selected + 1} de {services.length}.
          </p>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex items-stretch">
              {services.map((item, index) => (
                <div
                  key={item.title}
                  className="flex min-w-0 flex-[0_0_84%] px-2 md:flex-[0_0_50%] md:px-3 lg:flex-[0_0_33.333%]"
                >
                  <article className="flex h-full w-full flex-col rounded-3xl bg-white p-5 text-foreground shadow-[0_16px_40px_rgba(0,0,0,0.16)] md:p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-terracotta/15 text-brand-terracotta [&_svg]:h-6 [&_svg]:w-6">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-brand-teal md:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                      {item.description}
                    </p>

                    <div className="mt-auto border-t border-border pt-5">
                      <WhatsAppLink
                        target="_blank"
                        rel="noopener noreferrer"
                        href={`https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações sobre ${item.title}.`}
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-whatsapp/10 px-3 py-2.5 text-sm font-semibold text-brand-whatsapp transition-colors hover:bg-brand-whatsapp hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-whatsapp"
                      >
                        <WhatsappLogo className="h-5 w-5" />
                        Entrar em contato
                      </WhatsAppLink>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
