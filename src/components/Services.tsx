import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { buildWhatsAppUrl, consultationMessage } from "@/lib/whatsapp";

export function Services() {
  return (
    <section id="servicios" className="subtle-band section-pad">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center reveal">
          <p className="section-kicker">
            Reclamos laborales para trabajadores
          </p>
          <h2 className="mt-3 font-serif-display text-4xl text-[#211437] sm:text-5xl">
            Areas de asesoramiento
          </h2>
          <div className="gold-rule mx-auto mt-5" />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.title}
                aria-label={`Consultar por ${service.title}`}
                className="premium-card premium-card-hover group p-7 reveal"
                href={buildWhatsAppUrl(consultationMessage(service.title.toLowerCase()))}
                rel="noreferrer"
                target="_blank"
              >
                <span className="grid size-16 place-items-center rounded-[6px] bg-[#5f3b80] text-[#d8b66f] shadow-lg shadow-[#211437]/10 transition group-hover:bg-[#211437]">
                  <Icon className="size-8" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-serif-display text-2xl text-[#211437]">
                  {service.title}
                </h3>
                <p className="mt-3 min-h-28 text-sm leading-7 text-[#51475d]">
                  {service.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#6a4388]">
                  Revisar mi caso
                  <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
