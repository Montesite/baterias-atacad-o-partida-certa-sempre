import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import bgContact from "@/assets/bg-contact.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ContactSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal();

  return (
    <section id="contato" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgContact})` }}
        role="img"
        aria-label="Motor de carro com bateria"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(0,0%,100%,0.93)] to-[hsl(0,0%,100%,0.96)]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          ref={titleRef}
          className={`text-center mb-8 sm:mb-12 duration-1000 ease-bounce transition-all ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-3 sm:mb-4">
            Entre em contato
          </h2>
          <div className={`w-16 h-1 bg-secondary mx-auto mb-4 sm:mb-6 rounded-full duration-900 ease-bounce transition-all delay-300 ${titleVisible ? "scale-x-100" : "scale-x-0"}`} />
          <p className="text-muted-foreground max-w-xl mx-auto text-base sm:text-lg">
            Estamos prontos para atender você. Fale conosco pelo WhatsApp ou visite nossa loja.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {[
            {
              href: "https://wa.me/5544999652193",
              external: true,
              icon: Phone,
              iconBg: "bg-whatsapp/10 group-hover:bg-whatsapp/20",
              iconColor: "text-whatsapp",
              title: "WhatsApp",
              text: "(44) 9 9965-2193",
            },
            {
              href: "mailto:atacadaodasbaterias695@gmail.com",
              external: false,
              icon: Mail,
              iconBg: "bg-primary/10 group-hover:bg-primary/20",
              iconColor: "text-primary",
              title: "E-mail",
              text: "atacadaodasbaterias695@gmail.com",
              breakAll: true,
              truncate: true,
            },
            {
              href: undefined,
              icon: MapPin,
              iconBg: "bg-primary/10",
              iconColor: "text-primary",
              title: "Endereço",
              html: "Av. Presidente John Kennedy, 197<br />Lar Paraná - Campo Mourão/PR",
            },
            {
              href: "https://www.instagram.com/atacadao.das.bateriasc.mourao?igsh=MTczZjVhNmtzZnUxeg%3D%3D&utm_source=qr",
              external: true,
              icon: Instagram,
              iconBg: "bg-secondary/10 group-hover:bg-secondary/20",
              iconColor: "text-secondary-foreground",
              title: "Instagram",
              text: "@atacadao.das.bateriasc.mourao",
            },
          ].map((item, i) => {
            const content = (
              <>
                <div className={`w-12 h-12 sm:w-14 sm:h-14 ${item.iconBg} rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 transition-colors`}>
                  <item.icon className={item.iconColor} size={22} />
                </div>
                <h3 className="font-heading font-semibold text-foreground text-sm sm:text-base mb-1">{item.title}</h3>
                {item.html ? (
                  <p className="text-muted-foreground text-xs sm:text-sm" dangerouslySetInnerHTML={{ __html: item.html }} />
                ) : (
                  <p className={`text-muted-foreground text-xs sm:text-sm ${item.breakAll ? "break-all" : ""} ${(item as any).truncate ? "overflow-hidden text-ellipsis" : ""} max-w-full`}>{item.text}</p>
                )}
              </>
            );

            const className = `bg-card/90 backdrop-blur-sm border border-border rounded-xl p-4 sm:p-6 text-center hover:shadow-md hover:-translate-y-2 duration-500 ease-bounce transition-all group overflow-hidden ${cardsVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`;

            return item.href ? (
              <a
                key={item.title}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={className}
                style={{ transitionDelay: cardsVisible ? `${i * 150}ms` : "0ms" }}
              >
                {content}
              </a>
            ) : (
              <div
                key={item.title}
                className={className}
                style={{ transitionDelay: cardsVisible ? `${i * 150}ms` : "0ms" }}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
