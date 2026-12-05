import { MapPin, MessageCircle } from "lucide-react";
import { NAV_LINKS, WA_MESSAGES, asset } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 px-4 pb-28 pt-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <img
            src={asset("logo-blusync.png")}
            alt="BluSync"
            className="h-9 w-auto"
          />
          <p className="mt-3 text-sm text-slate-400">
            Tu hidratación en piloto automático.
          </p>
          <p className="mt-4 text-xs text-slate-500">
            Proyecto académico — UTP · Innovación y Transformación Digital.
          </p>
        </div>

        <nav aria-label="Enlaces rápidos">
          <p className="mb-3 font-semibold">Enlaces rápidos</p>
          <ul className="space-y-2 text-sm text-slate-400">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-cyan-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-semibold">Canal oficial</p>
          <div className="flex flex-col items-start gap-3 text-sm">
            <a
              href={buildWhatsAppLink(WA_MESSAGES.catalogo)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400"
            >
              <MessageCircle size={16} /> Hablar con el asistente en WhatsApp
            </a>
            <a
              href={buildWhatsAppLink(WA_MESSAGES.ubicacion)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400"
            >
              <MapPin size={16} /> Pedir ubicación
            </a>
          </div>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} BluSync
      </p>
    </footer>
  );
}
