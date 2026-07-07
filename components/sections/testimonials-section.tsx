import { Quote } from "lucide-react";

import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { testimonialPlaceholders } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Testimonios"
          title="Confianza basada en claridad, reserva y orientación responsable."
          description="Este espacio queda preparado para publicar testimonios reales, verificados y autorizados. No se muestran opiniones ficticias ni atribuciones inventadas."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonialPlaceholders.map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.05}>
              <Card className="h-full border-slate-200 bg-slate-50 p-6 shadow-none">
                <Quote className="h-7 w-7 text-gold" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
