import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, consultationMessage } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      aria-label="Consultar por WhatsApp con Laboral Estudio de Abogados"
      className="whatsapp-float fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white transition hover:scale-105 sm:size-16"
      href={buildWhatsAppUrl(consultationMessage())}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle className="size-7" />
    </a>
  );
}
