import { Clock } from "lucide-react";
import bgHours from "@/assets/bg-hours.jpg";
import batteriesVariety from "@/assets/batteries-variety.jpg";

const schedule = [
  { days: "Segunda a sexta", hours: "08:00 às 18:00" },
  { days: "Sábado", hours: "08:00 às 14:00" },
  { days: "Domingo e feriados", hours: "Fechado" },
];

const HoursSection = () => {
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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Horário de funcionamento
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-4xl mx-auto">
          <img
            src={batteriesVariety}
            alt="Grande variedade de baterias automotivas disponíveis"
            className="rounded-2xl shadow-lg w-full h-[280px] object-cover"
          />

          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl border border-primary-foreground/15 overflow-hidden">
            {schedule.map((item, i) => (
              <div
                key={item.days}
                className={`flex items-center justify-between py-5 px-6 ${
                  i < schedule.length - 1 ? "border-b border-primary-foreground/10" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock className="text-secondary" size={20} />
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
