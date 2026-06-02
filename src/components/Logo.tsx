import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";

const LOGO = "/logo.png";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
  onClick?: () => void;
};

const LOGO_RATIO = 286 / 302;

const sizes = {
  header: {
    height: 44,
    width: Math.round(44 * LOGO_RATIO),
    className: "h-10 w-auto lg:h-11",
    nameClass: "font-serif text-xl font-semibold leading-tight lg:text-2xl",
    taglineClass: "text-xs text-gold lg:text-sm",
  },
  footer: {
    height: 52,
    width: Math.round(52 * LOGO_RATIO),
    className: "h-12 w-auto",
    nameClass: "font-serif text-2xl font-semibold leading-tight",
    taglineClass: "text-sm text-gold",
  },
} as const;

export function Logo({ variant = "header", className = "", onClick }: LogoProps) {
  const { width, height, className: sizeClass, nameClass, taglineClass } = sizes[variant];

  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-3 ${className}`}
      aria-label={`${site.fullName} — Ana sayfa`}
    >
      <Image
        src={LOGO}
        alt=""
        width={width}
        height={height}
        className={sizeClass}
        priority={variant === "header"}
      />
      <span className="flex flex-col">
        <span className={nameClass}>{site.name}</span>
        <span className={taglineClass}>{site.tagline}</span>
      </span>
    </Link>
  );
}
