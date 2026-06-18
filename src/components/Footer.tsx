import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { navigation, site } from "@/lib/data";
import { footerLinks } from "@/lib/legal";

export function Footer() {
  return (
    <footer className="bg-teal text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="footer" />
            <p className="mt-4 text-sm text-white/80">{site.description}</p>
            <div className="mt-6 flex gap-4">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="rounded-full border border-white/30 p-2 transition hover:border-gold hover:text-gold"
              >
                <InstagramIcon />
              </a>
              <a
                href={site.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="rounded-full border border-white/30 p-2 transition hover:border-gold hover:text-gold"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-white/30 p-2 transition hover:border-gold hover:text-gold"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Keşfet
            </h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              İletişim
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin size={18} className="shrink-0 text-gold" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="shrink-0 text-gold" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="shrink-0 text-gold" />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Rezervasyon
            </h3>
            <p className="text-sm text-white/80">
              Unutulmaz bir konaklama için hemen rezervasyon yapın.
            </p>
            <Link
              href={site.reservationUrl}
              className="mt-4 inline-block rounded-sm bg-gold px-6 py-3 text-sm font-medium transition hover:bg-gold-dark"
            >
              Online Rezervasyon
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-8 text-center text-xs text-white/60">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {site.fullName}. Tüm hakları saklıdır.
        </p>
      </div>
    </footer>
  );
}
