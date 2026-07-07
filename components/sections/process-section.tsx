import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="proceso" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Proceso de trabajo"
          title="Un método claro para ordenar tu caso y preparar tu solicitud."
          description="La orientación se desarrolla por etapas para mantener orden, trazabilidad y expectativas realistas."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <MotionReveal key={step.title} delay={index * 0.05}>
              <div className="relative h-full rounded-lg border bg-white p-6 shadow-sm">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
