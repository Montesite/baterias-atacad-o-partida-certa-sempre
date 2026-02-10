import { Clock } from "lucide-react";
import bgHours from "@/assets/bg-hours.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const schedule = [
  { days: "Segunda a sexta", hours: "08:00 às 18:00" },
  { days: "Sábado", hours: "08:00 às 14:00" },
  { days: "Domingo e feriados", hours: "Fechado" },
];

const HoursSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: cardRef, isVisible: cardVisible } = useScrollReveal();

  return (
    <section id="horarios" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${bgHours})` }}
        role="img"
        aria-label="Interior de loja de baterias"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(215,85%,12%,0.85)] to-[hsl(215,85%,8%,0.92)]" />

      <div className="relative z-10 container-site">
        <div
          ref={titleRef}
          className={`text-center mb-12 duration-1000 ease-bounce transition-all ${titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Horário de funcionamento
          </h2>
          <div className={`w-16 h-1 bg-secondary mx-auto rounded-full duration-900 ease-bounce transition-all delay-300 ${titleVisible ? "scale-x-100" : "scale-x-0"}`} />
        </div>

        <div
          ref={cardRef}
          className={`max-w-lg mx-auto duration-1000 ease-bounce transition-all delay-200 ${cardVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}
        >
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl border border-primary-foreground/15 overflow-hidden">
            {schedule.map((item, i) => (
              <div
                key={item.days}
                className={`flex items-center justify-between py-5 px-6 duration-700 ease-bounce transition-all ${
                  i < schedule.length - 1 ? "border-b border-primary-foreground/10" : ""
                } ${cardVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                style={{ transitionDelay: cardVisible ? `${400 + i * 200}ms` : "0ms" }}
              >
                <div className="flex items-center gap-3">
                  <Clock className="text-secondary animate-float" size={20} />
                  <span className="text-primary-foreground font-medium">{item.days}</span>
                </div>
                <span className="text-primary-foreground/80 font-heading font-semibold">{item.hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HoursSection;
