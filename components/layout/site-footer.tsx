import { Mail, MapPin, MessageCircle, Scale } from "lucide-react";

import { Container } from "@/components/container";
import { Separator } from "@/components/ui/separator";
import { navigationItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-navy text-white">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10">
                <Scale className="h-5 w-5 text-gold" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold">{siteConfig.name}</p>
                <p className="text-xs uppercase tracking-[0.28em] text-slate-300">
                  {siteConfig.role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">
              Orientación jurídica clara y acompañamiento documental para
              trámites, reclamaciones y consultas cotidianas.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Enlaces
            </p>
            <nav className="mt-4 grid gap-3" aria-label="Enlaces de pie de página">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Contacto
            </p>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a
                href={whatsappUrl}
                className="flex items-center gap-3 transition-colors hover:text-white"
                target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                WhatsApp
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                {siteConfig.contact.location}
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />
        <p className="text-sm text-slate-400">
          © {year} {siteConfig.name}. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
