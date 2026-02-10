import { Battery, Car, Truck, Wrench, Zap, HeadphonesIcon } from "lucide-react";

const services = [
  { icon: Battery, title: "Baterias automotivas", desc: "Para carros de passeio de todas as marcas e modelos." },
  { icon: Truck, title: "Baterias para caminhões", desc: "Linhas pesadas para veículos de carga com alta durabilidade." },
  { icon: Car, title: "Baterias para motos", desc: "Opções compactas e potentes para motocicletas." },
  { icon: Wrench, title: "Instalação no local", desc: "Troca rápida e segura, feita por profissionais." },
  { icon: Zap, title: "Teste de bateria", desc: "Diagnóstico gratuito para verificar a saúde da sua bateria." },
  { icon: HeadphonesIcon, title: "Atendimento especializado", desc: "Equipe pronta para orientar na melhor escolha." },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Nossos serviços
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Atuamos no mercado de baterias com soluções completas para o seu veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="group relative bg-card border border-border rounded-xl p-8 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors">
                <svc.icon className="text-secondary-foreground" size={24} />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{svc.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
