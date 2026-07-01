import {
  Banknote,
  BriefcaseBusiness,
  FileText,
  Gavel,
  Handshake,
  HeartPulse,
  Scale,
  ShieldCheck,
  Timer,
} from "lucide-react";
import type { IconContentItem } from "@/types/content";

export const services: IconContentItem[] = [
  {
    title: "Despidos e indemnizaciones",
    description:
      "Revisión de telegramas, liquidaciones finales e indemnizaciones para reclamar lo que corresponde.",
    icon: Gavel,
  },
  {
    title: "Trabajo en negro",
    description:
      "Asesoramiento para trabajadores no registrados, con análisis de antigüedad, tareas y pruebas disponibles.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Trabajo parcialmente registrado",
    description:
      "Reclamos por fecha de ingreso falsa, sueldo mal declarado, categoría incorrecta o jornada incompleta.",
    icon: FileText,
  },
  {
    title: "Accidentes y enfermedades laborales",
    description:
      "Acompañamiento en reclamos ante ART, incapacidades, prestaciones médicas, accidentes de trabajo y enfermedades profesionales.",
    icon: HeartPulse,
  },
  {
    title: "Diferencias salariales y horas extras",
    description:
      "Análisis de recibos, convenio, categoría, adicionales, horas extra y pagos por debajo de lo debido.",
    icon: Banknote,
  },
  {
    title: "Audiencias y reclamos administrativos",
    description:
      "Representación en audiencias, conciliaciones, reclamos administrativos, acuerdos y negociaciones previas.",
    icon: Handshake,
  },
  {
    title: "Representación judicial",
    description:
      "Intervención profesional en demandas laborales, acuerdos y seguimiento del proceso judicial.",
    icon: Scale,
  },
  {
    title: "Asesoramiento laboral",
    description:
      "Orientación clara para saber si corresponde reclamar y qué pasos conviene seguir antes de actuar.",
    icon: Timer,
  },
];

export const consultationTypes = [
  "Despido",
  "Trabajo en negro",
  "Trabajo parcialmente registrado",
  "Diferencias salariales",
  "Horas extras",
  "Accidente laboral",
  "Enfermedad laboral",
  "ART",
  "Indemnización",
  "Audiencia o reclamo administrativo",
  "Representación judicial",
  "Asesoramiento laboral",
] as const;

export const values: IconContentItem[] = [
  {
    title: "Atención personalizada",
    description: "Escuchamos cada caso con criterio profesional y trato cercano.",
    icon: ShieldCheck,
  },
  {
    title: "Experiencia",
    description:
      "Más de 8 años de trabajo especializado en la rama del Derecho Laboral, brindando asesoramiento y representación jurídica a trabajadores y empleadores con un enfoque profesional, personalizado y comprometido.",
    icon: Scale,
  },
  {
    title: "Compromiso y reserva",
    description:
      "Brindamos acompañamiento continuo durante cada etapa del proceso, con comunicación clara, atención personalizada y absoluta confidencialidad.",
    icon: Gavel,
  },
];
