import { ArrowRight } from "lucide-react";
import heroImage from "../../assets/hero-mansion.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Mansão de luxo com piscina ao entardecer — Rios Broker"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/60 to-background" />
      <div className="absolute inset-0 bg-radial-gold opacity-70" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-20 lg:px-10">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Imobiliária Premium · Goiás
          </span>
          <h1 className="mt-8 font-serif text-5xl leading-[1.05] text-foreground text-balance md:text-7xl lg:text-8xl">
            Encontre o imóvel ideal em Goiás com quem{" "}
            <span className="italic text-gold">entende do mercado</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Da conquista do primeiro apartamento ao luxo de uma mansão exclusiva
            — a Rios Broker conecta você às melhores oportunidades do estado.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#imoveis"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-base font-semibold text-gold-foreground shadow-gold transition-all hover:scale-[1.02] hover:shadow-elegant"
            >
              Quero encontrar meu imóvel
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={"WHATSAPP"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 bg-ink/30 px-8 py-4 text-base font-semibold text-foreground backdrop-blur transition-all hover:bg-gold/10 hover:border-gold"
            >
              Falar com um especialista
            </a>
          </div>

          <div className="mt-16 grid max-w-xl grid-cols-3 gap-8 border-t border-border/40 pt-8">
            {[
              { v: "+500", l: "Imóveis curados" },
              { v: "15 anos", l: "De mercado" },
              { v: "100%", l: "Atendimento dedicado" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-serif text-3xl text-gold md:text-4xl">
                  {s.v}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
