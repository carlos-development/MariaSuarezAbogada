import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { escapeHtml, normalizeContactPayload } from "@/lib/contact";
import { contactSchema } from "@/lib/contact-schema";

const envSchema = z.object({
  RESEND_API_KEY: z.string().min(1),
  CONTACT_TO_EMAIL: z.string().email(),
  CONTACT_FROM_EMAIL: z.string().email(),
});

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Solicitud inválida." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Revisa los campos del formulario.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const payload = normalizeContactPayload(parsed.data);

  if (payload.company) {
    return NextResponse.json({
      message: "Mensaje recibido correctamente.",
    });
  }

  const env = envSchema.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  });

  if (!env.success) {
    return NextResponse.json(
      { message: "El canal de contacto no está configurado." },
      { status: 500 },
    );
  }

  const resend = new Resend(env.data.RESEND_API_KEY);
  const safe = {
    name: escapeHtml(payload.name),
    email: escapeHtml(payload.email),
    phone: escapeHtml(payload.phone),
    message: escapeHtml(payload.message).replaceAll("\n", "<br />"),
  };

  try {
    await resend.emails.send({
      from: env.data.CONTACT_FROM_EMAIL,
      to: env.data.CONTACT_TO_EMAIL,
      replyTo: payload.email,
      subject: `Nueva solicitud de orientación jurídica de ${payload.name}`,
      text: [
        `Nombre: ${payload.name}`,
        `Correo: ${payload.email}`,
        `Teléfono: ${payload.phone}`,
        "",
        payload.message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0B1220">
          <h1>Nueva solicitud de orientación jurídica</h1>
          <p><strong>Nombre:</strong> ${safe.name}</p>
          <p><strong>Correo:</strong> ${safe.email}</p>
          <p><strong>Teléfono:</strong> ${safe.phone}</p>
          <hr />
          <p><strong>Mensaje:</strong></p>
          <p>${safe.message}</p>
        </div>
      `,
    });

    return NextResponse.json({
      message: "Mensaje enviado correctamente. Te contactaremos pronto.",
    });
  } catch {
    return NextResponse.json(
      { message: "No fue posible enviar el mensaje en este momento." },
      { status: 502 },
    );
  }
}
