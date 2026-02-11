import { Battery, Car, Truck, Wrench, Zap, HeadphonesIcon } from "lucide-react";
import bgServices from "@/assets/bg-services.jpg";
import batteryProduct from "@/assets/battery-product.jpg";
import batteryTest from "@/assets/battery-test.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  { icon: Battery, title: "Baterias automotivas", desc: "Para carros de passeio de todas as marcas e modelos." },
  { icon: Truck, title: "Baterias para caminhões", desc: "Linhas pesadas para veículos de carga com alta durabilidade." },
  { icon: Car, title: "Baterias para motos", desc: "Opções compactas e potentes para motocicletas." },
  { icon: Wrench, title: "Instalação no local", desc: "Troca rápida e segura, feita por profissionais." },
  { icon: Zap, title: "Teste de bateria", desc: "Diagnóstico gratuito para verificar a saúde da sua bateria." },
  { icon: HeadphonesIcon, title: "Atendimento especializado", desc: "Equipe pronta para orientar na melhor escolha." },
];

const ServicesSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: imagesRef, isVisible: imagesVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal();

  return (
    <section id="servicos" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgServices})` }}
        role="img"
        aria-label="Mecânico instalando bateria"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(215,85%,15%,0.88)] to-[hsl(215,85%,10%,0.93)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          ref={titleRef}
          className={`text-center mb-8 sm:mb-12 duration-1000 ease-bounce transition-all ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-3 sm:mb-4">
            Nossos serviços
          </h2>
          <div className={`w-16 h-1 bg-secondary mx-auto mb-4 sm:mb-6 rounded-full duration-900 ease-bounce transition-all delay-300 ${titleVisible ? "scale-x-100" : "scale-x-0"}`} />
          <p className="text-primary-foreground/70 max-w-xl mx-auto text-base sm:text-lg">
            Atuamos no mercado de baterias com soluções completas para o seu veículo.
          </p>
        </div>

        <div ref={imagesRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <img
            src={batteryProduct}
            alt="Bateria automotiva nova de alta qualidade"
            className={`rounded-xl w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover shadow-lg hover:scale-[1.02] duration-1000 ease-bounce transition-all ${imagesVisible ? "opacity-100 translate-x-0 scale-100" : "opacity-0 -translate-x-12 scale-95"}`}
          />
          <img
            src={batteryTest}
            alt="Teste de voltagem em bateria com multímetro"
            className={`rounded-xl w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover shadow-lg hover:scale-[1.02] duration-1000 ease-bounce transition-all delay-300 ${imagesVisible ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"}`}
          />
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((svc, i) => (
            <div
              key={svc.title}
              className={`group bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15 rounded-xl p-5 sm:p-6 md:p-8 hover:bg-primary-foreground/15 hover:border-secondary/40 hover:-translate-y-1 duration-500 ease-bounce transition-all ${cardsVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
              style={{ transitionDelay: cardsVisible ? `${i * 130}ms` : "0ms" }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-secondary/30 group-hover:scale-110 transition-all duration-300">
                <svc.icon className="text-secondary" size={22} />
              </div>
              <h3 className="font-heading font-semibold text-primary-foreground text-base sm:text-lg mb-1 sm:mb-2">{svc.title}</h3>
              <p className="text-primary-foreground/60 text-xs sm:text-sm leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
