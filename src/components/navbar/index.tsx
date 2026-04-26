import iconRB from "/RB-icon-Copia.png";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#top" className="flex gap-2 items-center justify-center">
          <img src={iconRB} alt="Rios Broker" width={50} />
          <span className="font-serif text-2xl font-semibold tracking-tight text-foreground">
            Rios
          </span>
          <span className="font-serif text-2xl font-semibold tracking-tight text-gold">
            Broker
          </span>
        </a>
        <nav className="hidden items-center gap-10 md:flex">
          {[
            { href: "#sobre", label: "Sobre" },
            { href: "#imoveis", label: "Imóveis" },
            { href: "#diferenciais", label: "Diferenciais" },
            { href: "#contato", label: "Contato" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={"WHATSAPP"}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground shadow-gold transition-transform hover:scale-105 md:inline-flex"
        >
          Falar com especialista
        </a>
      </div>
    </header>
  );
}
