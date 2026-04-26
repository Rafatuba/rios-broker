import { MapPin, ShieldCheck } from "lucide-react";

export default function LocalizacaoSeguranca() {
  return (
    <section className="bg-ink py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2 lg:px-10">
        <div className="rounded-3xl border border-border bg-card p-10 lg:p-14">
          <MapPin className="h-10 w-10 text-gold" />
          <h2 className="mt-6 font-serif text-3xl md:text-4xl">
            Atuamos em todo o estado de{" "}
            <span className="italic text-gold">Goiás</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Presença forte nas principais cidades e regiões valorizadas.
            Conhecemos onde estão as melhores oportunidades — Goiânia, Anápolis,
            Aparecida de Goiânia, Hidrolândia e muito mais.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Goiânia",
              "Anápolis",
              "Trindade",
              "Hidrolândia",
              "Aparecida de Goiânia",
            ].map((c) => (
              <span
                key={c}
                className="rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-xs font-medium text-gold"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-10 lg:p-14">
          <ShieldCheck className="h-10 w-10 text-gold" />
          <h2 className="mt-6 font-serif text-3xl md:text-4xl">
            Segurança em cada{" "}
            <span className="italic text-gold">negociação</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Cuidamos de toda a parte burocrática para garantir que sua
            negociação seja tranquila, segura e sem surpresas. Documentação,
            contratos e financiamento — tudo conferido por especialistas.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Análise documental completa",
              "Contratos validados",
              "Suporte pós-venda",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
