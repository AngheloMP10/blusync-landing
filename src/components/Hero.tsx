import { ArrowRight, MessageCircle } from "lucide-react";
import { WA_MESSAGES, asset } from "../data/blusyncData";
import { buildWhatsAppLink } from "../utils/whatsapp";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-4 pb-20 pt-36 md:pt-44"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[10%] top-1/2 h-[360px] w-[360px] rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="glass-card inline-block rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Hidratación inteligente modular
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Tu hidratación en{" "}
            <span className="text-gradient-blusync">piloto automático</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Hidratación pasiva y sin fricción para tus jornadas de estudio o
            trabajo: bebe con normalidad y BluSync se encarga del resto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#producto"
              className="bg-gradient-blusync inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-white transition hover:brightness-110"
            >
              Explorar Kit <ArrowRight size={18} />
            </a>
            <a
              href={buildWhatsAppLink(WA_MESSAGES.catalogo)}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-slate-100 transition hover:border-cyan-400/60"
            >
              <MessageCircle size={18} className="text-cyan-400" /> Consultar en
              WhatsApp
            </a>
          </div>
        </div>

        <div className="relative flex justify-center">
          <img
            src={asset("bottle-desk.png")}
            alt="Botella modular BluSync con base LED y app en smartphone"
            className="relative z-10 max-h-[520px] w-auto object-contain drop-shadow-[0_0_40px_rgba(6,182,212,0.35)]"
          />
        </div>
      </div>
    </section>
  );
}
