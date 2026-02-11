import { Phone } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-[500px] sm:min-h-[550px] md:min-h-[600px] lg:min-h-[700px] flex items-center justify-center pt-20"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${heroBg})` }}
        role="img"
        aria-label="Interior da loja Atacadão das Baterias com prateleiras de baterias"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(215,85%,15%,0.92)] to-[hsl(215,85%,20%,0.8)]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Text */}
          <div className="text-center md:text-left flex-1 min-w-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading font-black text-primary-foreground mb-3 sm:mb-4 leading-tight animate-fade-in-up">
              Atacadão das
              <span className="text-secondary block">Baterias</span>
            </h1>
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-primary-foreground/80 font-body mb-3 sm:mb-4 max-w-xl mx-auto md:mx-0 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              Soluções em energia para veículos com qualidade, preço justo e atendimento de confiança em Campo Mourão
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-secondary font-heading font-semibold italic mb-6 sm:mb-8 md:mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
              ⚡ Partida garantida em qualquer momento
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start opacity-0 animate-fade-in-up" style={{ animationDelay: "0.9s" }}>
              <a
                href="https://wa.me/5544999652193"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-secondary text-secondary-foreground font-heading font-bold text-base sm:text-lg rounded-lg hover:brightness-110 hover:scale-105 transition-all duration-300 shadow-lg"
              >
                <Phone size={20} />
                Solicitar orçamento
              </a>
              <a
                href="#sobre"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#sobre")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 font-heading font-semibold text-base sm:text-lg rounded-lg hover:bg-primary-foreground/20 hover:scale-105 transition-all duration-300"
              >
                Conheça a loja
              </a>
            </div>
          </div>

          {/* Logo */}
          <div className="hidden md:flex items-center justify-center flex-shrink-0 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <img
              src={logo}
              alt="Logo Atacadão das Baterias"
              className="w-36 lg:w-48 xl:w-64 h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
