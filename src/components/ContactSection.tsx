import { Phone, Mail, MapPin, Instagram } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="section-padding bg-muted">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Entre em contato
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Estamos prontos para atender você. Fale conosco pelo WhatsApp ou visite nossa loja.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <a
            href="https://wa.me/5544999652193"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-14 h-14 bg-whatsapp/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-whatsapp/20 transition-colors">
              <Phone className="text-whatsapp" size={24} />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">WhatsApp</h3>
            <p className="text-muted-foreground text-sm">(44) 9 9965-2193</p>
          </a>

          <a
            href="mailto:atacadaodasbaterias695@gmail.com"
            className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
              <Mail className="text-primary" size={24} />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">E-mail</h3>
            <p className="text-muted-foreground text-sm break-all">atacadaodasbaterias695@gmail.com</p>
          </a>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="text-primary" size={24} />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">Endereço</h3>
            <p className="text-muted-foreground text-sm">
              Av. Presidente John Kennedy, 197<br />
              Lar Paraná - Campo Mourão/PR
            </p>
          </div>

          <a
            href="https://www.instagram.com/atacadao.das.bateriasc.mourao?igsh=MTczZjVhNmtzZnUxeg%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
              <Instagram className="text-secondary-foreground" size={24} />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-1">Instagram</h3>
            <p className="text-muted-foreground text-sm">@atacadao.das.bateriasc.mourao</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
