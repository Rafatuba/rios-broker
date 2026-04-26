import { ArrowRight, MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden py-28 md:py-36">
      <div className="absolute inset-0 bg-linear-to-br from-gold/10 via-background to-background" />
      <div className="absolute inset-0 bg-radial-gold opacity-60" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-10">
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
          Próximo passo
        </span>
        <h2 className="mt-4 font-serif text-5xl text-balance md:text-6xl lg:text-7xl">
          Seu próximo imóvel está a um{" "}
          <span className="italic text-gold">passo</span>
        </h2>
        <div className="gold-divider mx-auto mt-8" />
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
          Não perca oportunidades exclusivas. Fale agora com um especialista e
          descubra as melhores opções disponíveis para você.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={"WHATSAPP"}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-10 py-5 text-base font-semibold text-gold-foreground shadow-gold transition-all hover:scale-[1.02]"
          >
            Quero meu imóvel ideal
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={"WHATSAPP"}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 bg-ink/30 px-10 py-5 text-base font-semibold text-foreground backdrop-blur transition-all hover:bg-gold/10 hover:border-gold"
          >
            <MessageCircle className="h-5 w-5 text-gold" />
            Atendimento via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
