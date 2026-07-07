import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  return (
    <section id="sobre-mi" className="bg-white py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <MotionReveal>
          <Card className="overflow-hidden border-slate-200 bg-slate-50 p-3 shadow-soft">
            <Image
              src="/maria-jose-suarez.jpg"
              alt="María José Suárez Trujillo en fotografía profesional"
              width={1080}
              height={1350}
              className="aspect-[4/5] rounded-lg object-cover object-top"
            />
          </Card>
        </MotionReveal>

        <MotionReveal delay={0.1}>
          <SectionHeading
            eyebrow={siteConfig.about.eyebrow}
            title={siteConfig.about.title}
            description={siteConfig.about.intro}
          />
          <div className="mt-7 grid gap-5 text-slate-600">
            {siteConfig.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-8">
                {paragraph}
              </p>
            ))}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-slate-50 p-5">
                <h3 className="font-semibold text-navy">Misión</h3>
                <p className="mt-2 text-sm leading-7">
                  {siteConfig.about.mission}
                </p>
              </div>
              <div className="rounded-lg border bg-slate-50 p-5">
                <h3 className="font-semibold text-navy">Visión</h3>
                <p className="mt-2 text-sm leading-7">
                  {siteConfig.about.vision}
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {siteConfig.about.values.map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-2 text-sm font-medium"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                  {value}
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
