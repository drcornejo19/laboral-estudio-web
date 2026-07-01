import { Camera, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  buildWhatsAppUrl,
  consultationMessage,
  instagramUrl,
} from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-[#211437] py-10 text-white">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <BrandMark light />
        <p className="text-sm text-white/65">
          © 2026 {siteConfig.name}. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-3">
          <a
            aria-label="Instagram"
            className="grid size-11 place-items-center rounded-[6px] border border-white/15 text-white transition hover:border-[#d8b66f] hover:bg-white/5 hover:text-[#d8b66f]"
            href={instagramUrl}
            rel="noreferrer"
            target="_blank"
          >
            <Camera className="size-5" />
          </a>
          <a
            aria-label="WhatsApp"
            className="grid size-11 place-items-center rounded-[6px] border border-white/15 text-white transition hover:border-[#d8b66f] hover:bg-white/5 hover:text-[#d8b66f]"
            href={buildWhatsAppUrl(consultationMessage())}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
