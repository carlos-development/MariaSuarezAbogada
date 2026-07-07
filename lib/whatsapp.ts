import { siteConfig } from "@/data/site";

export function buildWhatsAppUrl(message?: string) {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const text =
    message ??
    "Hola, me gustaría recibir orientación jurídica con María José Suárez Trujillo.";

  if (!number) {
    return "#contacto";
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
