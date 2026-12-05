import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, WA_MESSAGES, asset } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const cta = buildWhatsAppLink(WA_MESSAGES.reservar);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="glass-card mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3">
        <a href="#inicio" className="flex items-center gap-2">
          <img
            src={asset("logo-blusync.png")}
            alt="BluSync"
            className="h-8 w-auto"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={cta}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-blusync hidden rounded-full px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 md:inline-block"
        >
          Reservar Preventa
        </a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
          className="rounded-lg p-2 text-slate-200 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass-card mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-slate-200 hover:bg-white/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={cta}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-blusync mt-2 block rounded-full px-4 py-2 text-center font-semibold text-white"
              >
                Reservar Preventa
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
