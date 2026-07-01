import Image from "next/image";
import { values } from "@/data/services";

export function About() {
  return (
    <section id="nosotros" className="bg-[#211437] text-white">
      <div className="grid lg:grid-cols-2">
        <div className="px-6 section-pad sm:px-10 lg:ml-auto lg:w-[590px] lg:px-0 lg:pr-16">
          <div className="reveal">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#d8b66f]">
              Sobre nosotros
            </p>
            <h2 className="mt-4 font-serif-display text-4xl leading-tight sm:text-5xl">
              Abogados laboralistas a tu servicio
            </h2>
            <p className="mt-6 text-base leading-8 text-white/82">
              En Laboral Estudio de Abogados brindamos asesoramiento y
              representación legal en derecho laboral, con una mirada clara,
              estrategica y orientada a proteger los derechos de trabajadores.
              Acompañamos cada consulta con compromiso, confidencialidad y una
              explicación concreta de los pasos posibles.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-[6px] border border-white/10 bg-white/5 p-4 reveal"
                >
                  <Icon className="size-8 text-[#d8b66f]" strokeWidth={1.6} />
                  <h3 className="mt-4 text-sm font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[380px] lg:min-h-full">
          <Image
            src="/images/about-office-premium-2x.png"
            alt="Identidad visual de Laboral Estudio de Abogados"
            fill
            quality={100}
            className="object-cover object-center transition-opacity duration-500"
            sizes="(min-width: 1536px) 50vw, (min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-[#211437]/10" />
        </div>
      </div>
    </section>
  );
}
