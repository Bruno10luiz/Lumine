import type { Metadata } from "next";
import { Footer } from "../_components/footer";
import { Navigator } from "../_components/navigator";
import { WhatsAppLink } from "../_components/whatsapp-link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Lúmine",
  description:
    "Política de privacidade do site da Clínica Veterinária Lúmine, em Uberlândia/MG. Saiba como tratamos dados de navegação, cookies e contatos.",
};

const whatsappHref =
  "https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de falar sobre privacidade.";

export default function PoliticaDePrivacidade() {
  return (
    <>
      <Navigator />
      <main className="bg-brand-cream">
        <article className="container py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-medium text-brand-terracotta">Lúmine</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-brand-teal md:text-4xl">
              Política de Privacidade
            </h1>
            <p className="mt-3 text-sm text-foreground/60">
              Última atualização: 9 de dezembro de 2026
            </p>
            <p className="mt-6 leading-relaxed text-foreground/80">
              Esta política explica como a Clínica Veterinária Lúmine trata
              dados pessoais de quem visita o site{" "}
              <a
                href="https://luminevet.com.br/"
                className="font-medium text-brand-teal underline underline-offset-4"
              >
                luminevet.com.br
              </a>
              . Ela foi escrita para este site, que não tem cadastro, login nem
              formulário.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              1. Quem é a responsável
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              A responsável pelo tratamento dos dados coletados neste site é a
              Clínica Veterinária Lúmine, com atendimento na Avenida Oscarina
              Cunha Chaves, 343, Patrimônio, Uberlândia/MG. A responsável
              técnica é a médica veterinária Aline Vieira Fernandes Ferreira,
              CRMV-MG 23171.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Telefone:{" "}
              <a
                href="tel:+553432344952"
                className="font-medium text-brand-teal underline underline-offset-4"
              >
                (34) 3234-4952
              </a>
              . WhatsApp:{" "}
              <WhatsAppLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-teal underline underline-offset-4"
              >
                (34) 99631-0107
              </WhatsAppLink>
              .
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              2. Quais dados o site coleta
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Para navegar, você não precisa informar nome, e-mail, documento
              ou dados do pet. O site pode tratar, de forma automática:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
              <li>
                dados de navegação, como páginas visitadas, data e hora, origem
                da visita (incluindo anúncios), tipo de navegador, tipo de
                aparelho e identificadores de cookie;
              </li>
              <li>
                registros técnicos necessários para entregar a página e proteger
                o site, como endereço IP e agente de usuário, processados pelo
                serviço de hospedagem;
              </li>
              <li>
                o fato de você ter clicado em um botão de WhatsApp ou em um
                telefone, para medir contatos que chegam a partir de anúncios.
              </li>
            </ul>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Se você chamar a clínica pelo WhatsApp ou pelo telefone, a
              conversa fica nesses canais. Nome, telefone e o que você contar
              sobre o pet são usados para responder ao contato e prestar o
              atendimento. O WhatsApp é um serviço da Meta. A ligação segue pela
              operadora do seu telefone.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              3. Para que usamos esses dados
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
              <li>medir o resultado dos anúncios da clínica;</li>
              <li>entender como o site é usado e melhorar o conteúdo;</li>
              <li>responder contatos e cuidar dos pacientes;</li>
              <li>cumprir obrigações legais e guardar registros quando a lei exigir.</li>
            </ul>
            <p className="mt-3 leading-relaxed text-foreground/80">
              A Lúmine não vende dados pessoais e não usa o site para montar
              cadastro de tutores.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              4. Cookies e ferramentas de medição
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Cookies são pequenos arquivos gravados no navegador. Neste site
              eles servem para estatística e publicidade, por meio destas
              ferramentas:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-foreground/80">
              <li>
                Google Tag Manager (identificador GTM-NB7L38LQ), que organiza
                as etiquetas de medição;
              </li>
              <li>
                Google Ads e Google Analytics, que usam cookies para contar
                visitas, medir anúncios e entender a origem do acesso;
              </li>
              <li>
                o script em wa.luminevet.com.br, que registra cliques no
                WhatsApp e nos telefones ligados aos anúncios.
              </li>
            </ul>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Você pode apagar ou bloquear cookies nas configurações do
              navegador. O site continua utilizável. O que muda é que a visita
              e o clique podem deixar de aparecer nos relatórios.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              5. Com quem os dados são compartilhados
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Os dados de navegação e de medição são processados pelo Google
              (Ads, Analytics e Tag Manager), que pode armazená-los fora do
              Brasil. A hospedagem do site, na Netlify, pode tratar registros
              técnicos para entregar as páginas e manter a segurança. Se você
              abrir o Instagram da clínica ou o mapa do endereço, esses
              serviços (Meta e Google) passam a se aplicar àquela página.
            </p>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Também podemos compartilhar dados se uma autoridade exigir, ou
              para defender direito da clínica, sempre dentro da lei.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              6. Bases legais
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              O tratamento segue a Lei Geral de Proteção de Dados (Lei
              13.709/2018). Conforme o caso, a base é o legítimo interesse da
              clínica em medir anúncios e manter o site, a execução de
              procedimentos preliminares quando você pede atendimento, o
              consentimento quando a plataforma ou o navegador o exigir para
              cookies de publicidade, e o cumprimento de obrigação legal.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              7. Por quanto tempo guardamos
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Dados de medição permanecem pelo prazo das ferramentas do Google
              e dos registros da hospedagem, pelo tempo necessário às
              finalidades desta política. Informações de atendimento ficam pelo
              período do cuidado ao paciente e das obrigações legais da clínica,
              como prontuário e deveres fiscais, quando existirem.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              8. Seus direitos
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Você pode pedir confirmação do tratamento, acesso, correção,
              anonimização, portabilidade, eliminação dos dados desnecessários,
              informação sobre com quem os dados foram compartilhados e
              revogação do consentimento. Para isso, fale com a clínica pelo{" "}
              <WhatsAppLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-teal underline underline-offset-4"
              >
                WhatsApp
              </WhatsAppLink>{" "}
              ou pelo{" "}
              <a
                href="tel:+553432344952"
                className="font-medium text-brand-teal underline underline-offset-4"
              >
                telefone (34) 3234-4952
              </a>
              . Você também pode apresentar reclamação à Autoridade Nacional de
              Proteção de Dados (ANPD).
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              9. Crianças e adolescentes
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              O site se dirige a tutores. Não pedimos dados de crianças. Se um
              responsável identificar dado de criança ou adolescente enviado sem
              necessidade, pode pedir a exclusão pelos contatos acima.
            </p>

            <h2 className="mt-10 text-xl font-semibold text-brand-teal">
              10. Atualizações
            </h2>
            <p className="mt-3 leading-relaxed text-foreground/80">
              Se esta política mudar, a versão nova será publicada nesta mesma
              página, com a data de atualização no topo.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
