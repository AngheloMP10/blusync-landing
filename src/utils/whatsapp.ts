const WHATSAPP_NUMBER: string =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? "51927600289";

/** Genera un enlace profundo wa.me con el mensaje prellenado (UTF-8 seguro). */
export const buildWhatsAppLink = (message?: string): string => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};
