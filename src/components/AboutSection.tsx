import { ShieldCheck, DollarSign, Users, Sparkles } from "lucide-react";
import bgAbout from "@/assets/bg-about.jpg";
import mechanicImg from "@/assets/mechanic-battery.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const values = [
  { icon: ShieldCheck, title: "Qualidade em primeiro lugar", desc: "Trabalhamos com as melhores marcas do mercado." },
  { icon: DollarSign, title: "Preço justo", desc: "Preços competitivos para todos os bolsos." },
  { icon: Users, title: "Compromisso com o cliente", desc: "Atendimento dedicado e personalizado." },
  { icon: Sparkles, title: "Transparência e ética", desc: "Relação de confiança com cada cliente." },
];

const AboutSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal();

  return (
    <section id="sobre" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgAbout})` }}
        role="img"
        aria-label="Baterias em prateleira"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0,0%,100%,0.92)] to-[hsl(0,0%,100%,0.95)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          ref={titleRef}
          className={`text-center mb-8 sm:mb-12 duration-1000 ease-bounce transition-all ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-3 sm:mb-4">
            Sobre a empresa
          </h2>
          <div className={`w-16 h-1 bg-secondary mx-auto mb-4 sm:mb-6 rounded-full duration-900 ease-bounce transition-all delay-300 ${titleVisible ? "scale-x-100" : "scale-x-0"}`} />
        </div>

        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-center mb-10 sm:mb-16">
          <div className={`order-2 lg:order-1 duration-1000 ease-bounce transition-all delay-200 ${contentVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              O Atacadão das Baterias tem como objetivo oferecer sempre o melhor para nossos clientes, 
              desde um atendimento de excelência até a melhor qualidade em baterias para seu veículo.
            </p>
            <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-5 sm:p-8 shadow-sm border border-border hover:shadow-lg transition-shadow duration-500">
              <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-3 sm:mb-4">Nossa missão</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Fornecer baterias de qualidade com preços competitivos, agilidade e confiança, 
                garantindo soluções eficientes em energia para veículos.
              </p>
            </div>
          </div>
          <div className={`order-1 lg:order-2 duration-1000 ease-bounce transition-all delay-500 ${contentVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            <img
              src={mechanicImg}
              alt="Profissional segurando bateria automotiva na oficina"
              className="rounded-2xl shadow-lg w-full h-[220px] sm:h-[280px] md:h-[320px] lg:h-[350px] object-cover hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {values.map((val, i) => (
            <div
              key={val.title}
              className={`bg-card/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 text-center shadow-sm border border-border hover:shadow-md hover:-translate-y-2 duration-500 ease-bounce transition-all ${cardsVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
              style={{ transitionDelay: cardsVisible ? `${i * 180}ms` : "0ms" }}
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <val.icon className="text-primary" size={20} />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-sm sm:text-base mb-1 sm:mb-2">{val.title}</h3>
              <p className="text-muted-foreground text-xs sm:text-sm">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
