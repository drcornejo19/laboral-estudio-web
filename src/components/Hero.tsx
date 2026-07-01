import Image from "next/image";
import { ArrowRight, MessageCircle, Scale } from "lucide-react";
import { buildWhatsAppUrl, consultationMessage } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#211437] text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-legal.jpeg"
          alt="Martillo jurídico y balanza de justicia"
          fill
          priority
          className="object-cover object-center opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#211437_0%,rgba(33,20,55,0.94)_35%,rgba(33,20,55,0.54)_72%,rgba(33,20,55,0.2)_100%)]" />
      </div>

      <div className="section-shell grid min-h-[calc(100svh-80px)] items-center py-16 md:min-h-[690px]">
        <div className="max-w-3xl reveal">
          <div className="mb-7 inline-flex items-center gap-3 border border-[#cda65d]/45 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#d8b66f]">
            <Scale className="size-4" />
            Derecho laboral en Córdoba
          </div>
          <h1 className="font-serif-display text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Defendemos tus derechos laborales{" "}
            <span className="italic text-[#d8b66f]">
              con experiencia y compromiso.
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/86">
            Asesoramiento legal especializado en derecho laboral para
            trabajadores y empleadores. Revisamos despidos, trabajo no
            registrado, indemnizaciones, reclamos con la ART, accidentes y
            enfermedades del trabajo y diferencias salariales.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              aria-label="Consultar por WhatsApp con Laboral Estudio de Abogados"
              className="primary-cta inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-bold uppercase tracking-[0.08em]"
              href={buildWhatsAppUrl(consultationMessage())}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle className="size-5" />
              Consultar por WhatsApp
            </a>
            <a
              aria-label="Ver areas de asesoramiento laboral"
              className="secondary-cta inline-flex items-center justify-center gap-3 border border-white/35 bg-white/5 px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white backdrop-blur transition hover:border-[#d8b66f] hover:bg-white/10 hover:text-[#d8b66f]"
              href="#servicios"
            >
              Ver servicios
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl gap-3 border-l border-[#cda65d]/50 pl-5 text-sm leading-6 text-white/76 sm:grid-cols-3 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-5">
            <span>Despidos e indemnizaciones</span>
            <span>Trabajo en negro y ART</span>
            <span>Respuesta directa por WhatsApp</span>
          </div>
        </div>
      </div>
    </section>
  );
}
