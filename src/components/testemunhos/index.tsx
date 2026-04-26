import { Quote } from "lucide-react";

export default function Testemunhos() {
  const testimonials = [
    {
      n: "Mariana A.",
      r: "Compradora — Goiânia",
      q: "Consegui meu primeiro apartamento com total segurança. Atendimento incrível!",
    },
    {
      n: "Rodrigo F.",
      r: "Investidor — Aparecida de Goiânia",
      q: "Profissionais extremamente preparados, me ajudaram a investir no imóvel certo.",
    },
    {
      n: "Camila & Diego",
      r: "Imóvel — Hidrolândia",
      q: "Experiência premium do começo ao fim. Recomendo demais!",
    },
  ];
  return (
    <section className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Prova social
          </span>
          <h2 className="mt-4 font-serif text-4xl text-balance md:text-5xl lg:text-6xl">
            Quem já confiou, <span className="italic text-gold">recomenda</span>
          </h2>
          <div className="gold-divider mx-auto mt-8" />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.n}
              className="relative rounded-2xl border border-border bg-card p-8 shadow-card-premium transition-all hover:-translate-y-1 hover:border-gold/60"
            >
              <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/20" />
              <blockquote className="font-serif text-xl leading-relaxed text-foreground">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-5">
                <div className="font-semibold text-foreground">{t.n}</div>
                <div className="text-sm text-muted-foreground">{t.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
