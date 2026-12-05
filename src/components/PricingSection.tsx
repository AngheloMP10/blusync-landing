import { Check } from "lucide-react";
import { PLANS } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";
import Reveal from "./Reveal";

export default function PricingSection() {
  return (
    <section id="precios" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Planes y <span className="text-gradient-blusync">preventa</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
            Precios transparentes. Cada opción inicia tu reserva por WhatsApp.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <article
                className={`glass-card relative flex h-full flex-col rounded-2xl p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 ${
                  p.highlight
                    ? "border-cyan-400/60 shadow-[0_0_40px_rgba(6,182,212,0.2)]"
                    : ""
                }`}
              >
                {p.badge && (
                  <span className="bg-gradient-blusync absolute -top-3 left-8 rounded-full px-3 py-1 text-xs font-bold">
                    {p.badge}
                  </span>
                )}
                <h3 className="font-display text-lg font-bold">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-4xl font-extrabold">
                    {p.price}
                  </span>
                  {p.period && (
                    <span className="text-sm text-slate-400">{p.period}</span>
                  )}
                  {p.oldPrice && (
                    <span className="text-slate-500 line-through">
                      {p.oldPrice}
                    </span>
                  )}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-slate-300">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-cyan-400"
                      />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={buildWhatsAppLink(p.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block rounded-full py-3 text-center font-semibold transition ${
                    p.highlight
                      ? "bg-gradient-blusync text-white hover:brightness-110"
                      : "border border-slate-700 hover:border-cyan-400"
                  }`}
                >
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
