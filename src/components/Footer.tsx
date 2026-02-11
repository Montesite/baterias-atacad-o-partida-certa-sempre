import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Logo Atacadão das Baterias" className="h-10 w-10 sm:h-12 sm:w-12 object-contain" />
              <span className="font-heading font-bold text-base sm:text-lg">Atacadão das Baterias</span>
            </div>
            <p className="text-primary-foreground/70 text-sm text-center sm:text-left max-w-xs">
              Partida garantida em qualquer momento. Baterias de qualidade com os melhores preços de Campo Mourão.
            </p>
          </div>

          {/* Links rápidos */}
          <div className="flex flex-col items-center sm:items-start gap-2 sm:gap-3">
            <h3 className="font-heading font-semibold text-sm sm:text-base mb-1">Navegação</h3>
            {[
              { label: "Início", href: "#inicio" },
              { label: "Sobre", href: "#sobre" },
              { label: "Serviços", href: "#servicos" },
              { label: "Horários", href: "#horarios" },
              { label: "Contato", href: "#contato" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-primary-foreground/70 hover:text-secondary text-sm transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Contato */}
          <div className="flex flex-col items-center sm:items-start gap-2 sm:gap-3">
            <h3 className="font-heading font-semibold text-sm sm:text-base mb-1">Contato</h3>
            <a
              href="https://wa.me/5544999652193"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary text-sm transition-colors duration-300"
            >
              <Phone size={16} />
              (44) 9 9965-2193
            </a>
            <a
              href="mailto:atacadaodasbaterias695@gmail.com"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary text-sm transition-colors duration-300"
            >
              <Mail size={16} />
              <span className="break-all">atacadaodasbaterias695@gmail.com</span>
            </a>
            <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <MapPin size={16} className="shrink-0" />
              <span>Av. Pres. John Kennedy, 197 – Campo Mourão/PR</span>
            </div>
            <a
              href="https://www.instagram.com/atacadao.das.bateriasc.mourao"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/70 hover:text-secondary text-sm transition-colors duration-300"
            >
              <Instagram size={16} />
              @atacadao.das.bateriasc.mourao
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-5 flex items-center justify-center text-primary-foreground/50 text-xs text-center">
          <span>© {currentYear} Atacadão das Baterias. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
