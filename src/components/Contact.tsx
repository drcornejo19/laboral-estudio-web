import { Camera, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  buildWhatsAppUrl,
  consultationMessage,
  instagramUrl,
  whatsappDisplay,
} from "@/lib/whatsapp";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contacto" className="subtle-band section-pad">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="reveal">
          <p className="section-kicker">
            Consulta con nosotros
          </p>
          <h2 className="mt-3 font-serif-display text-4xl leading-tight text-[#211437] sm:text-5xl">
            Estamos para ayudarte
          </h2>
          <p className="mt-6 text-base leading-8 text-[#51475d]">
            Escribinos por WhatsApp o completa el formulario para ordenar la
            información de tu consulta. Revisamos la situación y te indicamos
            qué documentación conviene tener a mano.
          </p>

          <div className="mt-9 grid gap-4">
            <a
              aria-label={`Enviar consulta por WhatsApp al ${whatsappDisplay}`}
              className="premium-card premium-card-hover flex items-center gap-4 p-5"
              href={buildWhatsAppUrl(consultationMessage())}
              rel="noreferrer"
              target="_blank"
            >
              <Phone className="size-7 text-[#6a4388]" />
              <span>
                <span className="block font-semibold text-[#211437]">
                  WhatsApp
                </span>
                <span className="text-sm text-[#51475d]">{whatsappDisplay}</span>
              </span>
            </a>
            <div className="premium-card flex items-center gap-4 p-5">
              <MapPin className="size-7 text-[#6a4388]" />
              <span>
                <span className="block font-semibold text-[#211437]">
                  Ubicacion
                </span>
                <span className="whitespace-pre-line text-sm text-[#51475d]">
                  {siteConfig.location}
                </span>
              </span>
            </div>
            <a
              aria-label={`Abrir Instagram de ${siteConfig.name}`}
              className="premium-card premium-card-hover flex items-center gap-4 p-5"
              href={instagramUrl}
              rel="noreferrer"
              target="_blank"
            >
              <Camera className="size-7 text-[#6a4388]" />
              <span>
                <span className="block font-semibold text-[#211437]">
                  Instagram
                </span>
                <span className="text-sm text-[#51475d]">
                  {siteConfig.contact.instagramHandle}
                </span>
              </span>
            </a>
          </div>

          <a
            aria-label="Consultar por WhatsApp"
            className="primary-cta mt-7 inline-flex items-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-[0.08em]"
            href={buildWhatsAppUrl(consultationMessage())}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="size-5" />
            Consultar por WhatsApp
          </a>
        </div>

        <div className="reveal">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
