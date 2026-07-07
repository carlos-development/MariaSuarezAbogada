import type { ContactPayload } from "@/lib/contact-schema";

const normalizeText = (value: string) => value.trim().replace(/\s+/g, " ");

export function normalizeContactPayload(payload: ContactPayload): ContactPayload {
  return {
    name: normalizeText(payload.name),
    email: payload.email.trim().toLowerCase(),
    phone: normalizeText(payload.phone),
    message: payload.message.trim().slice(0, 1200),
    company: payload.company?.trim(),
  };
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
