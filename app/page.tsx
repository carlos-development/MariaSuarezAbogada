import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FAQSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PracticeAreasSection } from "@/components/sections/practice-areas-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";
import { practiceAreas } from "@/data/practice-areas";
import { siteConfig } from "@/data/site";

function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    image: `${siteConfig.url}/maria-jose-suarez.jpg`,
    description:
      "Orientación jurídica y acompañamiento documental para trámites, reclamaciones y revisión de casos en Colombia.",
    areaServed: siteConfig.contact.location,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.whatsappNumber || undefined,
    serviceType: practiceAreas.map((area) => area.title),
    knowsAbout: [
      "derechos de petición",
      "reclamaciones de telecomunicaciones",
      "habeas data",
      "comparendos",
      "fotomultas",
      "derecho laboral",
      "conciliaciones extrajudiciales",
      "revisión documental",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function Home() {
  return (
    <main>
      <JsonLd />
      <HeroSection />
      <AboutSection />
      <PracticeAreasSection />
      <ServicesSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
