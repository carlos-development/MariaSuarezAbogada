import { Container } from "@/components/container";
import { ContentCard } from "@/components/content-card";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Servicios"
          title="Orientación, revisión y preparación documental."
          description="Apoyo jurídico prudente para organizar el caso, preparar solicitudes y entender los próximos pasos sin promesas de resultado."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <MotionReveal key={service.title} delay={index * 0.04}>
              <ContentCard
                item={service}
                href={buildWhatsAppUrl(
                  `Hola, quisiera información sobre ${service.title}.`,
                )}
              />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
