import { z } from "zod";

const textField = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} es obligatorio.`)
    .max(max, `${label} no puede superar ${max} caracteres.`);

export const contactSchema = z.object({
  name: textField("El nombre", 2, 80),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido.")
    .max(120, "El correo no puede superar 120 caracteres."),
  phone: z
    .string()
    .trim()
    .min(7, "Ingresa un teléfono de contacto.")
    .max(30, "El teléfono no puede superar 30 caracteres.")
    .regex(/^[0-9+\-()\s.]+$/, "Ingresa un teléfono válido."),
  message: textField("El mensaje", 15, 1200),
  company: z.string().max(200).optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;
