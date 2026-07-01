import Image from "next/image";
import { siteConfig } from "@/data/site";

type BrandMarkProps = {
  compact?: boolean;
  light?: boolean;
};

export function BrandMark({ compact = false, light = false }: BrandMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border ${
          light
            ? "border-[#cda65d]/60 bg-black/20"
            : "border-[#cda65d]/45 bg-[#211437]"
        }`}
      >
        <Image
          src={siteConfig.assets.logoSymbol}
          alt=""
          width={44}
          height={44}
          sizes="44px"
          className="size-11 object-cover"
          priority
        />
      </span>
      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-serif-display text-2xl tracking-[0.28em] ${
              light ? "text-white" : "text-[#211437]"
            }`}
          >
            {siteConfig.shortName}
          </span>
          <span
            className={`mt-1 block text-xs italic tracking-[0.08em] ${
              light ? "text-[#d8b66f]" : "text-[#6b5684]"
            }`}
          >
            {siteConfig.subtitle}
          </span>
        </span>
      )}
    </div>
  );
}
