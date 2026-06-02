"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navigation, site } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-teal/95 backdrop-blur-md text-white shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Logo variant="header" onClick={() => setOpen(false)} />

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wide transition hover:text-gold ${
                pathname === item.href ? "text-gold" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={site.reservationUrl}
            className="rounded-sm bg-gold px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gold-dark"
          >
            Rezervasyon
          </Link>
        </nav>

        <button
          type="button"
          className="lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-teal px-4 py-6 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block py-1 text-lg ${
                    pathname === item.href ? "text-gold" : ""
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={site.reservationUrl}
                className="mt-2 inline-block rounded-sm bg-gold px-6 py-3 font-medium"
                onClick={() => setOpen(false)}
              >
                Rezervasyon
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
