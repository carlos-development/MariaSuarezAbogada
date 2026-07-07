import { Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="contacto" className="bg-white py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <MotionReveal>
          <SectionHeading
            eyebrow="Contacto"
            title="Cuéntanos tu situación y recibe orientación inicial."
            description="Completa el formulario o usa un canal directo. La información será tratada con reserva y alcance claro."
          />
          <div className="mt-8 grid gap-4">
            <a
              href={whatsappUrl}
              target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
              className="flex items-center gap-4 rounded-lg border bg-slate-50 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy">WhatsApp</span>
                <span className="text-sm text-slate-600">
                  Agendar orientación
                </span>
              </span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-4 rounded-lg border bg-slate-50 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy">Correo</span>
                <span className="text-sm text-slate-600">
                  {siteConfig.contact.email}
                </span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-lg border bg-slate-50 p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy">Ubicación</span>
                <span className="text-sm text-slate-600">
                  {siteConfig.contact.location}
                </span>
              </span>
            </div>
            <div className="flex items-start gap-4 rounded-lg border border-gold/30 bg-gold/10 p-4">
              <ShieldCheck
                className="mt-0.5 h-5 w-5 text-navy"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-slate-700">
                El envío del formulario no implica representación judicial ni
                actuación reservada. El alcance de la orientación se confirma
                antes de iniciar el servicio.
              </p>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <Card className="border-slate-200 bg-slate-50 p-6 shadow-soft sm:p-8">
            <ContactForm />
          </Card>
        </MotionReveal>
      </Container>
    </section>
  );
}
