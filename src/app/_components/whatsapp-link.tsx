import type { ComponentProps } from "react";

/**
 * O script wa.luminevet.com.br/t.js troca o href de wa.me antes da hidratação.
 * O clique continua sendo medido. Isto só evita o aviso de incompatibilidade.
 */
export function WhatsAppLink(props: ComponentProps<"a">) {
  return <a {...props} suppressHydrationWarning />;
}
