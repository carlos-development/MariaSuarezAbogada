# María José Suárez Trujillo | Orientación jurídica

Landing page estática, profesional y responsive para captar solicitudes de orientación jurídica y acompañamiento documental de María José Suárez Trujillo. Está construida con Next.js App Router y solo usa lógica dinámica para el envío del formulario por Route Handler.

El contenido está enfocado en orientación, revisión de casos, preparación de solicitudes, derechos de petición, reclamaciones administrativas, telecomunicaciones, comparendos, fotomultas, habeas data, reportes negativos, asuntos laborales y conciliaciones extrajudiciales en etapa de preparación.

## Stack

- Next.js 15
- TypeScript estricto
- TailwindCSS
- shadcn/ui
- Lucide React
- Framer Motion
- React Hook Form
- Zod
- Resend
- Deploy objetivo: GitHub -> Vercel

## Instalación local

```bash
npm install
```

Crea un archivo `.env.local` tomando como base `.env.example`.

```bash
cp .env.example .env.local
```

## Variables de entorno

```env
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
NEXT_PUBLIC_SITE_URL=https://abogadamariasuarez.datain.pro
NEXT_PUBLIC_WHATSAPP_NUMBER=
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_OFFICE_LOCATION=
```

No se debe versionar `.env.local`.

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000`.

## Validación

```bash
npm run lint
npm run typecheck
npm run build
```

## Resend

1. Crea una cuenta en Resend.
2. Verifica el dominio o usa un remitente permitido por Resend.
3. Genera una API key y configúrala como `RESEND_API_KEY`.
4. Define `CONTACT_FROM_EMAIL` con un correo remitente verificado.
5. Define `CONTACT_TO_EMAIL` con el correo donde se recibirán las solicitudes.

El formulario valida los datos en cliente y servidor, usa honeypot anti-spam y no almacena información en base de datos.

## Deploy en Vercel

1. Sube el repositorio a GitHub.
2. Importa el proyecto en Vercel.
3. Configura las variables de entorno en Vercel.
4. Asocia el dominio `abogadamariasuarez.datain.pro`.
5. Ejecuta un despliegue de producción.

## Edición de contenido

Los textos principales están centralizados en:

- `data/site.ts`
- `data/navigation.ts`
- `data/practice-areas.ts`
- `data/services.ts`
- `data/process.ts`
- `data/faqs.ts`
- `data/testimonials.ts`

La fotografía principal está en `public/maria-jose-suarez.jpg`. Para reemplazarla, conserva el mismo nombre o actualiza las rutas en los componentes.

## Alcance legal del contenido

La página no ofrece representación judicial, litigio, defensa judicial ni promesas de resultado. Cuando un caso requiere firma profesional, representación judicial o actuación reservada a abogado inscrito, el contenido indica que debe acudirse al profesional correspondiente.

## SEO y Lighthouse

Incluye:

- Metadata API
- Open Graph
- Twitter Cards
- URL canónica
- `robots.ts`
- `sitemap.ts`
- `manifest.ts`
- JSON-LD de `ProfessionalService`
- Imágenes con `alt`
- Estructura semántica y navegación por anclas

Checklist antes de producción:

- Configurar correo real.
- Configurar WhatsApp real con indicativo internacional.
- Configurar ubicación real.
- Revisar textos definitivos.
- Agregar tarjeta profesional solo si se decide mostrarla cuando corresponda.
- Publicar únicamente testimonios reales y autorizados.
- Ejecutar Lighthouse en Vercel.
