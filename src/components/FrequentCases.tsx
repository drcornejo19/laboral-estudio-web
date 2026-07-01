import { ArrowRight, MessageCircle } from "lucide-react";
import { frequentCases } from "@/data/problems";
import {
  buildWhatsAppUrl,
  consultationMessage,
  problemConsultationMessage,
} from "@/lib/whatsapp";

export function FrequentCases() {
  return (
    <section className="bg-white section-pad">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="reveal">
          <p className="section-kicker">
            Casos frecuentes
          </p>
          <h2 className="mt-3 font-serif-display text-4xl leading-tight text-[#211437] sm:text-5xl">
            Si estás atravesando una situación laboral, podemos orientarte
          </h2>
          <div className="gold-rule mt-6" />
          <p className="mt-7 text-base leading-8 text-[#51475d]">
            Muchas consultas empiezan con dudas simples: si corresponde
            reclamar, como responder una comunicacion o si la liquidacion esta
            bien calculada. El primer paso es revisar tu caso con claridad.
          </p>
          <a
            aria-label="Consultar mi caso por WhatsApp"
            className="secondary-cta mt-8 inline-flex items-center gap-3 bg-[#211437] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#5f3b80]"
            href={buildWhatsAppUrl(consultationMessage())}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="size-5" />
            Consultar mi caso
          </a>
        </div>

        <div className="grid gap-3">
          {frequentCases.map((caseText, index) => (
            <a
              aria-label={`Consultar por WhatsApp: ${caseText}`}
              className="premium-card premium-card-hover group flex items-center justify-between gap-5 p-5 text-[#211437] reveal"
              href={buildWhatsAppUrl(problemConsultationMessage(caseText))}
              key={caseText}
              rel="noreferrer"
              target="_blank"
            >
              <span className="flex items-center gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-[6px] bg-[#211437] text-xs font-bold text-[#d8b66f]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold leading-6">
                  {caseText}
                </span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-[#6a4388] transition group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
