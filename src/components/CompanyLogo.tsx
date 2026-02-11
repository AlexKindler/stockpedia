"use client";

import { useState } from "react";
import { brandColors } from "@/data/exchangeStocks";
import { stockDomains } from "@/data/exchangeStocks";

const sizeMap = {
  sm: { container: "w-8 h-8", text: "text-[10px]", px: 32 },
  md: { container: "w-10 h-10", text: "text-xs", px: 40 },
  lg: { container: "w-12 h-12", text: "text-sm", px: 48 },
  xl: { container: "w-16 h-16", text: "text-lg", px: 64 },
};

interface CompanyLogoProps {
  slug: string;
  name: string;
  ticker: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Inc\.?|Corp\.?|Ltd\.?|PLC|SE|AG|SA|NV|Co\.?|Group|Holdings?|International|Enterprises?|Corporation|Limited|& Co\.?|Tbk\.?|Bhd\.?|ASA|AB|Oyj|S\.?A\.?S?\.?|S\.?p\.?A\.?|N\.?V\.?|plc)\b/gi, "")
    .replace(/[.,()&]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = cleaned.split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) return name.replace(/[^a-zA-Z]/g, "").substring(0, 2).toUpperCase();
  if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
  return words.slice(0, 2).map(w => w[0]).join("").toUpperCase();
}

function getFaviconUrl(domain: string, sizePx: number): string {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=${sizePx}`;
}

export default function CompanyLogo({ slug, name, ticker, size = "md", className = "" }: CompanyLogoProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const domain = stockDomains[slug];
  const colors = brandColors[slug];

  const initials = getInitials(name);
  const { container, text, px } = sizeMap[size];

  const gradientFrom = colors?.from ?? "from-slate-600";
  const gradientTo = colors?.to ?? "to-slate-800";

  const showImage = domain && !imgError && imgLoaded;

  return (
    <div className={`${container} relative shrink-0 ${className}`}>
      {/* Always render initials fallback underneath */}
      <div
        className={`${container} rounded-lg bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center shadow-sm absolute inset-0 transition-opacity ${showImage ? "opacity-0" : "opacity-100"}`}
      >
        <span className={`${text} font-semibold text-white/90 tracking-tight leading-none`}>
          {initials}
        </span>
      </div>

      {/* Try to load image on top */}
      {domain && !imgError && (
        <img
          src={getFaviconUrl(domain, px)}
          alt={`${name} logo`}
          className={`${container} rounded-lg object-contain bg-white p-0.5 absolute inset-0 transition-opacity ${imgLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgError(true)}
          loading="lazy"
        />
      )}
    </div>
  );
}
