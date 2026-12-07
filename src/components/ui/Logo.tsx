"use client";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";

export function Logo({ className = "w-[190px]", sizes = "(min-width: 1024px) 250px, 190px", priority = false }: { className?: string; sizes?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const { logo, logoWidth, logoHeight, name } = site.brand;
  if (!logo || failed) return <span className="text-xl font-semibold text-brand-teal">{name}</span>;
  return <Image src={logo} alt={name} width={logoWidth} height={logoHeight} sizes={sizes} priority={priority} quality={90} onError={() => setFailed(true)} className={`h-auto ${className}`} />;
}
