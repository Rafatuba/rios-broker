import {
  Award,
  Handshake,
  Search,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react";

export default function Diferenciais() {
  const differentials = [
    {
      icon: Search,
      t: "Curadoria estratégica",
      d: "Cada imóvel é selecionado com critério.",
    },
    {
      icon: Handshake,
      t: "Atendimento consultivo",
      d: "Entendemos seu objetivo, não apenas vendemos.",
    },
    {
      icon: TrendingUp,
      t: "Análise de mercado",
      d: "Decisões guiadas por dados e expertise.",
    },
    { icon: Zap, t: "Agilidade", d: "Processos rápidos e sem fricção." },
    {
      icon: Award,
      t: "Foco em alto padrão",
      d: "Exclusividade em cada negociação.",
    },
    {
      icon: ShieldCheck,
      t: "Segurança total",
      d: "Burocracia cuidada do início ao fim.",
    },
  ];

  return (
    <section id="diferenciais" className="py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Diferenciais
          </span>
          <h2 className="mt-4 font-serif text-4xl text-balance md:text-5xl lg:text-6xl">
            Por que escolher a{" "}
            <span className="italic text-gold">Rios Broker?</span>
          </h2>
          <div className="gold-divider mx-auto mt-8" />
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {differentials.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.t}
                className="group relative bg-background p-10 transition-colors hover:bg-card"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition-all group-hover:scale-110 group-hover:bg-gradient-gold group-hover:text-gold-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-2xl">{d.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {d.d}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
