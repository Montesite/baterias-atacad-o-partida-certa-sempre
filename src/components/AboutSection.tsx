import { ShieldCheck, DollarSign, Users, Sparkles } from "lucide-react";
import bgAbout from "@/assets/bg-about.jpg";

const values = [
  { icon: ShieldCheck, title: "Qualidade em primeiro lugar", desc: "Trabalhamos com as melhores marcas do mercado." },
  { icon: DollarSign, title: "Preço justo", desc: "Preços competitivos para todos os bolsos." },
  { icon: Users, title: "Compromisso com o cliente", desc: "Atendimento dedicado e personalizado." },
  { icon: Sparkles, title: "Transparência e ética", desc: "Relação de confiança com cada cliente." },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgAbout})` }}
        role="img"
        aria-label="Baterias em prateleira"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0,0%,100%,0.92)] to-[hsl(0,0%,100%,0.95)]" />

      <div className="relative z-10 container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Sobre a empresa
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            O Atacadão das Baterias tem como objetivo oferecer sempre o melhor para nossos clientes, 
            desde um atendimento de excelência até a melhor qualidade em baterias para seu veículo.
          </p>
        </div>

        <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-8 md:p-12 shadow-sm border border-border mb-12">
          <h3 className="text-xl font-heading font-bold text-foreground mb-4">Nossa missão</h3>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Fornecer baterias de qualidade com preços competitivos, agilidade e confiança, 
            garantindo soluções eficientes em energia para veículos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val) => (
            <div
              key={val.title}
              className="bg-card/90 backdrop-blur-sm rounded-xl p-6 text-center shadow-sm border border-border hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <val.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{val.title}</h3>
              <p className="text-muted-foreground text-sm">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
