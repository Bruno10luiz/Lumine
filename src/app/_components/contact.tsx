import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { Phone } from "lucide-react";
import { WhatsAppLink } from "./whatsapp-link";

const ctaClass =
    "flex w-full items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream";

export function Contact() {
    return (
        <section
            id="contact"
            className="flex w-full flex-col items-center bg-brand-cream px-4 py-20 text-center md:py-24"
        >
            <h2
                data-aos="fade-up"
                className="mb-10 text-3xl font-semibold tracking-tight text-brand-teal md:text-4xl"
            >
                Fale Conosco
            </h2>

            <div className="grid w-full max-w-sm grid-cols-1 gap-8">
                <div
                    data-aos="fade-up"
                    className="flex flex-col items-center gap-2"
                >
                    <a
                        href="tel:+553432344952"
                        className={`${ctaClass} bg-brand-teal hover:bg-brand-teal/90 focus-visible:ring-brand-teal`}
                    >
                        <Phone className="h-5 w-5" />
                        LIGAR AGORA
                    </a>
                    <span className="text-sm font-semibold tracking-wide text-foreground/70 select-all">
                        (34) 3234-4952
                    </span>
                </div>
                <div
                    data-aos="fade-up"
                    className="flex flex-col items-center gap-2"
                >
                    <WhatsAppLink
                        href="https://wa.me/5534996310107?text=Olá, vim pelo site e gostaria de mais informações."
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${ctaClass} bg-brand-whatsapp hover:bg-brand-whatsapp/90 focus-visible:ring-brand-whatsapp`}
                    >
                        <WhatsappLogo className="h-5 w-5" weight="fill" />
                        FALAR NO WHATSAPP
                    </WhatsAppLink>
                    <span className="text-sm font-semibold tracking-wide text-foreground/70 select-all">
                        (34) 9 9631-0107
                    </span>
                </div>
            </div>
        </section>
    );
}
