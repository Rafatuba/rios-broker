import { ArrowRight } from "lucide-react";

export default function Atendimento() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 md:py-36">
      <div className="absolute inset-0 bg-radial-gold opacity-50" />
      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
          Atendimento
        </span>
        <h2 className="mt-4 font-serif text-4xl text-balance md:text-5xl lg:text-6xl">
          Um especialista <span className="italic text-gold">dedicado</span> a
          você
        </h2>
        <div className="gold-divider mx-auto mt-8" />
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
          Aqui você não é só mais um cliente. Nossa equipe acompanha você em
          cada etapa — da escolha à assinatura do contrato. Entendemos seu
          perfil, suas necessidades e apresentamos as melhores opções com total
          transparência.
        </p>
        <div className="mt-10">
          <a
            href={"WHATSAPP"}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-base font-semibold text-gold-foreground shadow-gold transition-all hover:scale-[1.02]"
          >
            Falar com um corretor agora
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
