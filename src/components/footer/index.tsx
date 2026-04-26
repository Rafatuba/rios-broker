import { Laptop, MapPin, MessageCircle, Phone, Smartphone } from "lucide-react";
import iconRB from "/RB-icon-Copia.png";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-ink py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img src={iconRB} alt="Rios Broker" width={50} />
              <span className="font-serif text-2xl font-semibold text-foreground">
                Rios
              </span>
              <span className="font-serif text-2xl font-semibold text-gold">
                Broker
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Imobiliária premium especializada no mercado goiano. Conectando
              pessoas aos imóveis que transformam vidas.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-gold hover:text-gold"
              >
                <Smartphone className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-gold hover:text-gold"
              >
                <Laptop className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg text-foreground">Contato</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold" /> (62) 0000-0000
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold" /> Goiás — Brasil
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-foreground">Navegação</h4>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#sobre" className="transition-colors hover:text-gold">
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="#imoveis"
                  className="transition-colors hover:text-gold"
                >
                  Imóveis
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  className="transition-colors hover:text-gold"
                >
                  Diferenciais
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="transition-colors hover:text-gold"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} Rios Broker. Todos os direitos
            reservados.
          </p>
          <p>CRECI 987654 · Goiás, Brasil</p>
        </div>
      </div>
    </footer>
  );
}
