import type { ReactNode } from "react";

type HeroContentProps = {
  children: ReactNode;
  className?: string;
};

/** Hero metinleri — kontrast için gölge ve hafif cam panel */
export function HeroContent({ children, className = "" }: HeroContentProps) {
  return (
    <div
      className={`relative z-10 mx-auto max-w-4xl rounded-2xl border border-white/10 bg-teal/25 px-6 py-10 text-center text-white shadow-2xl backdrop-blur-[2px] md:px-12 md:py-12 ${className}`}
    >
      <div className="hero-text">{children}</div>
    </div>
  );
}
