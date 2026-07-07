import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const trustIcons = [ShieldCheck, Clock3, CheckCircle2];

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
    >
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <MotionReveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/20 text-navy">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {siteConfig.hero.eyebrow}
            </div>

            <h1 className="mt-8 text-balance text-5xl font-black leading-[0.95] tracking-normal text-navy sm:text-6xl lg:text-7xl">
              {siteConfig.hero.titlePrefix}{" "}
              <span className="text-primary">
                {siteConfig.hero.titleHighlight}
              </span>{" "}
              {siteConfig.hero.titleSuffix}
            </h1>
            <div className="mt-2 h-1.5 w-52 rounded-full bg-gold/60" />

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              {siteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a
                  href={whatsappUrl}
                  target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
                >
                  {siteConfig.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contacto">{siteConfig.hero.secondaryCta}</a>
              </Button>
            </div>

            <div className="mt-9 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              {siteConfig.hero.trustItems.map((item, index) => {
                const Icon = trustIcons[index] ?? CheckCircle2;
                return (
                  <div key={item} className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.12}>
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -inset-6 rounded-[2rem] bg-blue-100/40 blur-3xl" />
            <div className="relative rounded-[2rem] border bg-white p-3 shadow-soft">
              <Image
                src="/maria-jose-suarez.jpg"
                alt="Retrato profesional de María José Suárez Trujillo"
                width={1080}
                height={1350}
                priority
                className="aspect-[4/5] rounded-[1.5rem] object-cover object-top"
              />
            </div>

            <div className="absolute -left-4 top-12 rounded-2xl border bg-white/95 p-4 shadow-lift sm:-left-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary">
                  <Star className="h-5 w-5 fill-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold text-navy">Atención 1:1</p>
                  <p className="text-xs text-slate-500">Acompañamiento claro</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 bottom-10 rounded-2xl border bg-white/95 p-4 shadow-lift sm:-right-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-navy">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-bold text-navy">Ruta jurídica inicial</p>
                  <p className="text-xs text-slate-500">
                    Orientación responsable
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
