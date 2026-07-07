export const siteConfig = {
  name: "María José Suárez Trujillo",
  shortName: "María José Suárez",
  role: "Asesoría Jurídica",
  domain: "abogadamariasuarez.datain.pro",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://abogadamariasuarez.datain.pro",
  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
      "contacto@abogadamariasuarez.datain.pro",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    location: process.env.NEXT_PUBLIC_OFFICE_LOCATION ?? "Colombia",
  },
  hero: {
    eyebrow: "Orientación jurídica digital · Respuesta oportuna",
    titlePrefix: "Orientación jurídica clara para",
    titleHighlight: "proteger",
    titleSuffix: "tus derechos con criterio y responsabilidad.",
    description:
      "Acompañamiento en derechos de petición, reclamaciones, comparendos, fotomultas, reportes negativos, asuntos laborales y revisión documental.",
    primaryCta: "Agendar orientación",
    secondaryCta: "Ir al formulario",
    trustItems: [
      "Atención personalizada",
      "Comunicación clara",
      "Confidencialidad",
    ],
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Orientación jurídica cercana, honesta y responsable.",
    intro:
      "Soy María José Suárez, profesional en derecho con vocación de servicio y enfoque en brindar orientación jurídica clara, cercana y responsable.",
    paragraphs: [
      "Mi propósito es ayudarte a entender tu situación, organizar tus documentos y construir una ruta de acción práctica frente a trámites, reclamaciones, derechos de petición, comparendos, fotomultas, asuntos laborales y consultas jurídicas cotidianas.",
      "Creo en una asesoría honesta, sin promesas irreales y con comunicación clara desde el primer contacto. Cada caso se revisa con cuidado, confidencialidad y compromiso, buscando que tomes decisiones informadas y seguras.",
      "Actualmente enfoco mi acompañamiento en orientación jurídica, revisión documental, preparación de solicitudes y trámites en los que el ciudadano puede actuar directamente. Cuando un caso requiere representación judicial o actuación reservada a abogado inscrito, se informa de manera transparente para que el usuario pueda acudir al profesional correspondiente.",
    ],
    values: [
      "Orientación responsable",
      "Revisión cuidadosa",
      "Comunicación clara",
      "Confidencialidad",
    ],
    mission:
      "Brindar orientación jurídica práctica y comprensible para que cada persona pueda organizar su caso y tomar decisiones informadas.",
    vision:
      "Construir un servicio de asesoría jurídica moderna, cercana y transparente, centrado en la claridad documental y la prevención.",
  },
  socialLinks: [] as Array<{ label: string; href: string }>,
};
