import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { WA_MESSAGES } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";

const QUICK_ACTIONS = [
  { label: "Ver catálogo y precios", message: WA_MESSAGES.catalogo },
  { label: "Reservar kit", message: WA_MESSAGES.reservar },
  { label: "Pedir catálogo PDF", message: WA_MESSAGES.brochure },
];

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="glass-card w-72 animate-[fadeIn_.25s_ease] rounded-2xl p-4 shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <p className="text-sm font-semibold">Asistente IA en línea</p>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Elige una consulta y continúa en WhatsApp.
          </p>
          <div className="mt-3 space-y-2">
            {QUICK_ACTIONS.map((a) => (
              <a
                key={a.label}
                href={buildWhatsAppLink(a.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-slate-700 px-4 py-2 text-sm transition hover:border-cyan-400 hover:bg-cyan-500/10"
              >
                {a.label}
              </a>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar asistente" : "Abrir asistente de WhatsApp"}
        aria-expanded={open}
        className="bg-gradient-blusync flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_0_30px_rgba(6,182,212,0.5)] transition hover:scale-105"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </div>
  );
}
