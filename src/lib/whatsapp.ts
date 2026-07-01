import { siteConfig } from "@/data/site";
import type { ConsultationFormData } from "@/types/content";

export const whatsappDisplay = siteConfig.contact.whatsappDisplay;
export const whatsappNumber = siteConfig.contact.whatsappNumber;
export const instagramUrl = siteConfig.contact.instagramUrl;

function cleanMessageValue(value: string) {
  const normalized = value.trim();

  return normalized.length > 0 ? normalized : "-";
}

export function buildWhatsAppUrl(message: string) {
  const encodedMessage = encodeURIComponent(message.trim());

  return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}

export function consultationMessage(topic = "consulta laboral") {
  return `Hola, quiero realizar una ${cleanMessageValue(topic)} con ${siteConfig.name}.`;
}

export function problemConsultationMessage(problem: string) {
  return `Hola, quiero consultar con ${siteConfig.name}. Mi situación es: ${cleanMessageValue(problem)}`;
}

export function pricingPlanMessage(planTitle: string) {
  return `Hola, quiero consultar por el ${cleanMessageValue(planTitle)} para la web de ${siteConfig.name}.`;
}

export function consultationFormMessage({
  name,
  phone,
  type,
  message,
}: ConsultationFormData) {
  return [
    `Hola, quiero realizar una consulta con ${siteConfig.name}.`,
    `Nombre: ${cleanMessageValue(name)}`,
    `Teléfono: ${cleanMessageValue(phone)}`,
    `Tipo de consulta: ${cleanMessageValue(type)}`,
    `Mensaje: ${cleanMessageValue(message)}`,
  ].join("\n");
}
