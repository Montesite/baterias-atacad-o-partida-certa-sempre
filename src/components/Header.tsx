import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Horários", href: "#horarios" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const headerHeight = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-20 px-4 sm:px-6 md:px-8">
        <a
          href="#inicio"
          onClick={(e) => { e.preventDefault(); handleNavClick("#inicio"); }}
          className="flex items-center gap-2 sm:gap-3 hover:scale-105 transition-transform duration-300 min-w-0"
        >
          <img src={logo} alt="Logo Atacadão das Baterias" className="h-10 w-10 sm:h-12 sm:w-12 object-contain flex-shrink-0" />
          <span className="text-primary-foreground font-heading font-bold text-sm sm:text-base lg:text-lg hidden xs:block truncate">
            Atacadão das Baterias
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Menu principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="relative px-3 xl:px-4 py-2 text-primary-foreground/80 hover:text-secondary font-medium text-sm transition-colors rounded-md hover:bg-primary-foreground/10 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-secondary after:transition-all after:duration-300 hover:after:w-3/4"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5544999652193"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 xl:ml-3 px-4 xl:px-5 py-2 bg-secondary text-secondary-foreground font-semibold text-sm rounded-md hover:brightness-110 hover:scale-105 transition-all duration-300"
          >
            Fale conosco
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-primary-foreground p-2 hover:scale-110 transition-transform"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      <nav
        className={`lg:hidden bg-primary border-t border-primary-foreground/10 px-4 sm:px-6 overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"}`}
        aria-label="Menu mobile"
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
            className="block py-3 text-primary-foreground/80 hover:text-secondary font-medium text-sm transition-colors border-b border-primary-foreground/10 last:border-0"
            style={{ transitionDelay: menuOpen ? `${i * 50}ms` : "0ms" }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://wa.me/5544999652193"
          target="_blank"
          rel="noopener noreferrer"
          className="block mt-3 px-5 py-3 bg-secondary text-secondary-foreground font-semibold text-sm rounded-md text-center hover:brightness-110 transition-all"
        >
          Fale conosco
        </a>
      </nav>
    </header>
  );
};

export default Header;
