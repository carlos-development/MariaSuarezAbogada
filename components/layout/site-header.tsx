"use client";

import { ArrowRight, Menu, Scale } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigationItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-transparent bg-slate-50/80 backdrop-blur transition-all",
        isScrolled && "border-slate-200 bg-white/90 shadow-sm",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-6">
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-3 rounded-full focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Ir al inicio"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lift">
            <Scale className="h-5 w-5" aria-hidden="true" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-gold" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-bold leading-4 text-navy sm:text-base">
              {siteConfig.shortName}
            </span>
            <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
              {siteConfig.role}
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 lg:flex"
        >
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-navy focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="navy" size="lg">
            <a href={whatsappUrl} target={whatsappUrl.startsWith("http") ? "_blank" : undefined}>
              Agenda tu consulta
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{siteConfig.shortName}</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 grid gap-2" aria-label="Navegación móvil">
              {navigationItems.map((item) => (
                <SheetClose asChild key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-navy focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    {item.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <Button asChild variant="navy" className="mt-8 w-full">
              <a
                href={whatsappUrl}
                target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
                onClick={() => setOpen(false)}
              >
                Agenda tu consulta
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </Container>
    </header>
  );
}
