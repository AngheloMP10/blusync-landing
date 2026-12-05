import { BellOff, Brain, Sprout } from "lucide-react";
import { asset } from "../data/blusyncData";
import Reveal from "./Reveal";

const FEATURES = [
  {
    icon: Sprout,
    title: "Núcleo Botánico",
    text: "Una planta que evoluciona visualmente a medida que cumples tu meta de hidratación.",
  },
  {
    icon: Brain,
    title: "Coach IA predictivo",
    text: "Aprende tus horarios y adapta sus recomendaciones a tu rutina.",
  },
  {
    icon: BellOff,
    title: "Sin alarmas invasivas",
    text: "Te guía en el momento justo, sin interrumpir tu concentración.",
  },
];

export default function AppShowcase() {
  return (
    <section id="app" className="px-4 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal className="relative flex justify-center">
          <div className="pointer-events-none absolute top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[100px]" />
          <img
            src={asset("app-nucleo.png")}
            alt="App BluSync con Núcleo Botánico"
            className="relative z-10 max-h-[560px] w-auto object-contain"
          />
        </Reveal>

        <Reveal delay={120}>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Una app que{" "}
            <span className="text-gradient-blusync">entiende tu día</span>
          </h2>
          <ul className="mt-8 space-y-6">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="glass-card flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                  <Icon className="text-cyan-400" size={22} />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-slate-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
