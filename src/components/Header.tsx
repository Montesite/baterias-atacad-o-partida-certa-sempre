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
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg">
      <div className="container-site flex items-center justify-between h-20 px-4 md:px-8">
        <a
          href="#inicio"
          onClick={(e) => { e.preventDefault(); handleNavClick("#inicio"); }}
          className="flex items-center gap-3"
        >
          <img src={logo} alt="Logo Atacadão das Baterias" className="h-12 w-12 rounded-full object-cover" />
          <span className="text-primary-foreground font-heading font-bold text-lg hidden sm:block">
            Atacadão das Baterias
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Menu principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="px-4 py-2 text-primary-foreground/80 hover:text-secondary font-medium text-sm transition-colors rounded-md hover:bg-primary-foreground/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/5544999652193"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-5 py-2 bg-secondary text-secondary-foreground font-semibold text-sm rounded-md hover:brightness-110 transition-all"
          >
            Fale conosco
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-primary-foreground p-2"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="md:hidden bg-primary border-t border-primary-foreground/10 px-4 pb-4" aria-label="Menu mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="block py-3 text-primary-foreground/80 hover:text-secondary font-medium text-sm transition-colors border-b border-primary-foreground/10 last:border-0"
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
      )}
    </header>
  );
};

export default Header;
