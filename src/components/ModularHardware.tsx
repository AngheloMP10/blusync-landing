import { useState } from "react";
import { FileText } from "lucide-react";
import { MODULES, WA_MESSAGES } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";
import Reveal from "./Reveal";

type Zone = keyof typeof MODULES;

export default function ModularHardware() {
  const [active, setActive] = useState<Zone>("puck");
  const info = MODULES[active];

  return (
    <section id="producto" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Un kit,{" "}
            <span className="text-gradient-blusync">
              dos zonas independientes
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-400">
            Separar la electrónica del líquido es la clave del diseño. Explora
            cada zona.
          </p>
        </Reveal>

        <div
          role="tablist"
          className="glass-card mx-auto mt-10 flex w-fit rounded-full p-1"
        >
          {(Object.keys(MODULES) as Zone[]).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={active === key}
              onClick={() => setActive(key)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === key
                  ? "bg-gradient-blusync text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {MODULES[key].label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          {/* Esquema de zonas */}
          <div className="mx-auto flex w-64 flex-col items-center gap-3">
            <div
              className={`flex h-56 w-full items-center justify-center rounded-3xl border text-center text-sm font-semibold transition-all duration-500 ${
                active === "envase"
                  ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_40px_rgba(6,182,212,0.35)]"
                  : "border-slate-800 bg-[#0D1528] opacity-50"
              }`}
            >
              Zona Húmeda
              <br />
              Envase
            </div>
            <div
              className={`flex h-20 w-full items-center justify-center rounded-3xl border text-center text-sm font-semibold transition-all duration-500 ${
                active === "puck"
                  ? "border-violet-400 bg-violet-500/10 shadow-[0_0_40px_rgba(124,58,237,0.4)]"
                  : "border-slate-800 bg-[#0D1528] opacity-50"
              }`}
            >
              Zona Seca · Puck
            </div>
          </div>

          <div key={active} className="animate-[fadeIn_.4s_ease]">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              {info.zone}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold">
              {info.label}
            </h3>
            <p className="mt-2 text-slate-400">{info.intro}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {info.specs.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="glass-card rounded-xl p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60"
                >
                  <Icon className="mb-2 text-cyan-400" size={22} />
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-slate-400">{text}</p>
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppLink(WA_MESSAGES.brochure)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/50 px-5 py-2 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/10"
            >
              <FileText size={16} /> Pedir catálogo PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
