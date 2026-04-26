import { Building2, Home, Crown, Gem, ArrowRight } from "lucide-react";

import apartmentImg from "../../assets/property-apartment.jpg";
import houseImg from "../../assets/property-house.jpg";
import luxuryImg from "../../assets/property-luxury.jpg";
import mansionImg from "../../assets/property-mansion.jpg";

export default function Portfolio() {
  const properties = [
    {
      img: apartmentImg,
      icon: Building2,
      cat: "Apartamentos acessíveis",
      desc: "O primeiro passo para conquistar seu lar próprio.",
      range: "A partir de R$ 100 mil",
    },
    {
      img: houseImg,
      icon: Home,
      cat: "Casas familiares",
      desc: "Espaço, conforto e localização para sua família crescer.",
      range: "R$ 200 mil – R$ 400 mil",
    },
    {
      img: luxuryImg,
      icon: Crown,
      cat: "Imóveis de alto padrão",
      desc: "Acabamentos refinados em endereços exclusivos.",
      range: "R$ 500 mil – R$ 1 mi",
    },
    {
      img: mansionImg,
      icon: Gem,
      cat: "Mansões exclusivas",
      desc: "Propriedades únicas para quem busca o extraordinário.",
      range: "Acima de R$ 1 mi",
    },
  ];
  return (
    <section id="imoveis" className="relative bg-ink py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Portfólio
          </span>
          <h2 className="mt-4 font-serif text-4xl text-balance md:text-5xl lg:text-6xl">
            Encontre o imóvel <span className="italic text-gold">perfeito</span>{" "}
            para você
          </h2>
          <div className="gold-divider mx-auto mt-8" />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Trabalhamos com curadoria rigorosa para oferecer imóveis que atendem
            diferentes perfis e objetivos. Aqui você encontra desde
            oportunidades acessíveis até propriedades acima de R$ 1 milhão.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((p) => {
            const Icon = p.icon;
            return (
              <article
                key={p.cat}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-2 hover:border-gold/60 hover:shadow-elegant"
              >
                <div className="relative aspect-4/5 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.cat}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/90 text-gold-foreground backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl">{p.cat}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-wider text-gold">
                    {p.range}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <a
            href={"WHATSAPP"}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-8 py-4 text-base font-semibold text-gold-foreground shadow-gold transition-all hover:scale-[1.02]"
          >
            Ver imóveis disponíveis
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
