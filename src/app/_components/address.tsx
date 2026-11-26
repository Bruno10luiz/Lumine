"use client";

import { ExternalLink } from "lucide-react";

export function Address() {
  return (
    <div
      id="endereco"
      className="flex w-full flex-col items-center overflow-x-hidden bg-brand-teal px-4 py-20 text-center text-white md:py-24"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <h2
          className="text-3xl font-semibold tracking-tight md:text-4xl"
          data-aos="fade-left"
        >
          Nossa localização
        </h2>
        <a
          href="https://maps.app.goo.gl/56ysj3ahtctaD3Df6"
          target="_blank"
          rel="noopener noreferrer"
          title="Abre em uma nova aba"
          data-aos="fade-left"
          className="mt-4 inline-flex max-w-full items-start justify-center gap-2 rounded-sm text-base text-white/85 underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal md:text-lg"
        >
          <ExternalLink className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hover:underline">
            Avenida Oscarina Cunha Chaves, 343 - Patrimônio - Uberlândia | MG
          </span>
          <span className="sr-only">Abre em uma nova aba.</span>
        </a>
        <h2
          className="mt-12 text-3xl font-semibold tracking-tight md:text-4xl"
          data-aos="fade-left"
        >
          Horário de atendimento
        </h2>
        <p className="mt-4 text-base text-white/85 md:text-lg" data-aos="fade-left">
          Estamos abertos todos os dias da semana, inclusive feriados
        </p>
        <p className="mt-2 text-lg font-medium text-white" data-aos="fade-left">
          das 08h às 20h
        </p>
      </div>
    </div>
  );
}
