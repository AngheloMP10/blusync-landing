import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { PROBLEMS, SOLUTIONS } from "../data/blusyncData";
import Reveal from "./Reveal";

export default function ProblemSolution() {
  return (
    <section id="problema" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">
            El problema <span className="text-slate-500">vs.</span>{" "}
            <span className="text-gradient-blusync">la solución</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="glass-card h-full rounded-2xl border-red-500/20 p-8">
              <h3 className="mb-6 font-display text-xl font-bold text-red-300">
                Lo que ofrece el mercado
              </h3>
              <ul className="space-y-5">
                {PROBLEMS.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <AlertTriangle
                      className="mt-1 shrink-0 text-red-400"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold">{p.title}</p>
                      <p className="text-sm text-slate-400">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="glass-card h-full rounded-2xl border-cyan-500/30 p-8">
              <h3 className="mb-6 font-display text-xl font-bold text-cyan-300">
                Lo que propone BluSync
              </h3>
              <ul className="space-y-5">
                {SOLUTIONS.map((s) => (
                  <li key={s.title} className="flex gap-3">
                    <CheckCircle2
                      className="mt-1 shrink-0 text-cyan-400"
                      size={20}
                    />
                    <div>
                      <p className="font-semibold">{s.title}</p>
                      <p className="text-sm text-slate-400">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
