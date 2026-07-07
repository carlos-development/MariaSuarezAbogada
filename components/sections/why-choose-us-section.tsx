import { CheckCircle2, ShieldCheck } from "lucide-react";

import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { whyChooseUs } from "@/data/process";

export function WhyChooseUsSection() {
  return (
    <section className="bg-navy py-20 text-white lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <MotionReveal>
          <SectionHeading
            eyebrow="Por qué elegirnos"
            title="Confianza profesional para entender y organizar tu situación."
            description="El servicio prioriza claridad, confidencialidad, respuesta oportuna y revisión cuidadosa."
            className="[&_h2]:text-white [&_p]:text-slate-300"
          />
        </MotionReveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {whyChooseUs.map((item, index) => (
            <MotionReveal key={item} delay={index * 0.04}>
              <Card className="h-full border-white/10 bg-white/5 p-5 text-white shadow-none">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
                    {index === 0 ? (
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                  <h3 className="font-semibold">{item}</h3>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
