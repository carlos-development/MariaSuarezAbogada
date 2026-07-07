import { Container } from "@/components/container";
import { ContentCard } from "@/components/content-card";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { practiceAreas } from "@/data/practice-areas";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function PracticeAreasSection() {
  return (
    <section id="areas" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Áreas de orientación"
          title="Acompañamiento jurídico para trámites, reclamaciones y documentos."
          description="Cada solicitud se revisa con cuidado, alcance claro y enfoque práctico para que puedas actuar con información suficiente."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {practiceAreas.map((area, index) => (
            <MotionReveal key={area.title} delay={index * 0.03}>
              <ContentCard
                item={area}
                href={buildWhatsAppUrl(
                  `Hola, me gustaría recibir orientación sobre ${area.title}.`,
                )}
              />
            </MotionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
