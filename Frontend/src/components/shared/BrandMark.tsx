import Image from "next/image";
import { cn } from "@/lib/cn";

export type BrandMarkVariant = "horizontal" | "symbol";
export type BrandMarkTone = "dark-bg" | "light-bg" | "mono";

interface BrandMarkProps {
  variant?: BrandMarkVariant;
  tone?: BrandMarkTone;
  className?: string;
  priority?: boolean;
}

/**
 * Approved Paris Media Lab Split P / PML SVG logo renderer.
 *
 * Asset mapping (verified against SVG contents in /public/images/):
 * - dark-bg horizontal: /images/pml-wordmark-dark.svg (#EFEEE9 text + #C3E64B mark)
 * - light-bg horizontal: /images/pml-wordmark-light.svg (#131312 text + #C3E64B mark)
 * - symbol (lime): /images/pml-monogram.svg
 * - symbol (mono): /images/pml-monogram-mono.svg
 */
export function BrandMark({
  variant = "horizontal",
  tone = "dark-bg",
  className,
  priority = false,
}: BrandMarkProps) {
  if (variant === "symbol") {
    const src =
      tone === "mono"
        ? "/images/pml-monogram-mono.svg"
        : "/images/pml-monogram.svg";

    return (
      <Image
        src={src}
        alt="Paris Media Lab monogram"
        width={120}
        height={120}
        priority={priority}
        className={cn("h-10 w-10 object-contain select-none", className)}
      />
    );
  }

  const src =
    tone === "light-bg"
      ? "/images/pml-wordmark-light.svg"
      : "/images/pml-wordmark-dark.svg";

  return (
    <Image
      src={src}
      alt="Paris Media Lab — Innovating Experiences with purpose"
      width={660}
      height={144}
      priority={priority}
      className={cn("h-9 w-auto object-contain select-none sm:h-10", className)}
    />
  );
}
