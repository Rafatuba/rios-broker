import { Gem } from "lucide-react";

export default function Autoridade() {
  return (
    <section id="sobre" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Autoridade
          </span>
          <h2 className="mt-4 font-serif text-4xl text-balance md:text-5xl lg:text-6xl">
            Especialistas no mercado imobiliário de{" "}
            <span className="italic text-gold">Goiás</span>
          </h2>
          <div className="gold-divider mt-8" />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            A Rios Broker nasceu com o propósito de transformar a experiência de
            compra e venda de imóveis. Atuamos com transparência, estratégia e
            um atendimento personalizado para cada cliente.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Com conhecimento profundo do mercado goiano, ajudamos você a tomar
            decisões seguras — seja para morar ou investir.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[
            {
              t: "Atendimento personalizado",
              d: "Cada cliente é único — e tratamos assim.",
            },
            {
              t: "Portfólio diversificado",
              d: "Da entrada ao topo do mercado.",
            },
            { t: "Alto padrão", d: "Especialistas em imóveis exclusivos." },
            {
              t: "Suporte completo",
              d: "Do primeiro contato à entrega das chaves.",
            },
          ].map((item) => (
            <div
              key={item.t}
              className="group rounded-2xl border border-border bg-card p-7 shadow-card-premium transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-gold"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
                <Gem className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl">{item.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
