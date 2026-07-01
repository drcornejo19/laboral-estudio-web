"use client";

import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/site";
import { buildWhatsAppUrl, consultationMessage } from "@/lib/whatsapp";
import { BrandMark } from "./BrandMark";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappHref = buildWhatsAppUrl(consultationMessage());

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#211437]/95 text-white shadow-xl shadow-[#211437]/10 backdrop-blur">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label="Ir al inicio">
          <BrandMark light />
        </Link>

        <nav
          aria-label="Navegacion principal"
          className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.12em] text-white/82 lg:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              className="transition hover:text-[#d8b66f]"
              href={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="secondary-cta inline-flex items-center gap-2 bg-[#6a4388] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/15 transition hover:bg-[#7a5198]"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
        </div>

        <button
          aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
          className="grid size-11 place-items-center border border-white/20 text-white lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-[#211437] lg:hidden">
          <nav
            aria-label="Navegacion principal movil"
            className="section-shell grid gap-1 py-5"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                className="px-1 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white/86"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              className="primary-cta mt-2 inline-flex w-fit items-center gap-2 px-5 py-3 text-sm font-bold text-[#211437]"
              href={whatsappHref}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle className="size-4" />
              Consultar ahora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
