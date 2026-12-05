import { STEPS } from "../data/blusyncData";
import Reveal from "./Reveal";

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            Cómo <span className="text-gradient-blusync">funciona</span>
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <li className="glass-card h-full rounded-2xl p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60">
                <span className="bg-gradient-blusync flex h-11 w-11 items-center justify-center rounded-full font-display text-lg font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">
                  {s.title}
                </h3>
                <p className="mt-2 text-slate-400">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
