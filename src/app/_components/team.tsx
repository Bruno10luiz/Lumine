"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Check } from "lucide-react";
import Sthefany from "../../../public/Sthefany.webp";
import Aline from "../../../public/Aline.webp";
import Image from "next/image";
import React from "react";

const feedbacks = [
  {
    vet: "Dra. Sthefany Lara",
    tech1: "Médica Veterinária graduada na UFU em 2020",
    tech2: "Clínica e cirurgia geral ",
    tech3: "Pós graduanda em Geriatria",
    tech4: "Pós graduanda neonatologia",
    image: Sthefany,
  },

  {
    vet: "Dra. Aline Vieira",
    tech1: "Médica Veterinária graduada na UFU em 2020",
    tech2: "Mestre em Ciências Veterinárias - UFU",
    tech3: "Especialista em Oftalmologia Clínica Veterinária",
    tech4: "Clínica Veterinária",
    image: Aline,
  },
];

const arrowClass =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-brand-teal shadow-md transition-colors hover:bg-brand-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2";

export function Team() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-brand-cream py-20 md:py-24">
      <div className="container">
        <h2
          className="mb-10 text-center text-3xl font-semibold tracking-tight text-brand-teal md:text-4xl"
          data-aos="fade-down"
        >
          Nossos profissionais
        </h2>

        <div className="relative mx-auto max-w-4xl" data-aos="fade-right">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {feedbacks.map((item, index) => (
                <div key={index} className="min-w-0 flex-[0_0_100%] px-3">
                  <article className="flex h-full flex-col items-center gap-6 rounded-2xl bg-brand-teal p-6 text-center text-white shadow-sm md:flex-row md:items-center md:p-8 md:text-left">
                    <Image
                      src={item.image}
                      alt={item.vet}
                      className="h-56 w-44 shrink-0 rounded-2xl object-cover"
                    />

                    <div className="w-full">
                      <h2 className="text-2xl font-semibold tracking-tight">
                        {item.vet}
                      </h2>

                      <ul className="mt-4 space-y-2.5">
                        <li className="flex items-start justify-center gap-2.5 text-sm leading-relaxed text-white/90 md:justify-start">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
                          {item.tech1}
                        </li>
                        <li className="flex items-start justify-center gap-2.5 text-sm leading-relaxed text-white/90 md:justify-start">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
                          {item.tech2}
                        </li>
                        <li className="flex items-start justify-center gap-2.5 text-sm leading-relaxed text-white/90 md:justify-start">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
                          {item.tech3}
                        </li>
                        <li className="flex items-start justify-center gap-2.5 text-sm leading-relaxed text-white/90 md:justify-start">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-terracotta" />
                          {item.tech4}
                        </li>
                      </ul>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {feedbacks.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Profissional anterior"
                className={`${arrowClass} absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2`}
                onClick={scrollPrev}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                aria-label="Próximo profissional"
                className={`${arrowClass} absolute right-0 top-1/2 z-10 -translate-y-1/2 translate-x-1/2`}
                onClick={scrollNext}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
