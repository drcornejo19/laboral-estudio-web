import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";

export function FAQ() {
  return (
    <section id="preguntas" className="bg-white section-pad">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="reveal">
          <p className="section-kicker">
            Preguntas frecuentes
          </p>
          <h2 className="mt-3 font-serif-display text-4xl leading-tight text-[#211437] sm:text-5xl">
            Respuestas claras antes de iniciar tu consulta
          </h2>
          <div className="gold-rule mt-6" />
          <p className="mt-7 text-base leading-8 text-[#51475d]">
            Cada caso laboral tiene particularidades. Estas respuestas sirven
            como orientación inicial; para definir una estrategia conviene
            revisar la documentación y los antecedentes.
          </p>
        </div>

        <div className="grid gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="premium-card group p-6 transition hover:border-[#cda65d]/60 reveal"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif-display text-xl text-[#211437]">
                {faq.question}
                <ChevronDown className="size-5 shrink-0 text-[#6a4388] transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#51475d]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
