import { Clock } from "lucide-react";

const schedule = [
  { days: "Segunda a sexta", hours: "08:00 às 18:00" },
  { days: "Sábado", hours: "08:00 às 14:00" },
  { days: "Domingo e feriados", hours: "Fechado" },
];

const HoursSection = () => {
  return (
    <section id="horarios" className="section-padding bg-primary">
      <div className="container-site">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Horário de funcionamento
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="max-w-lg mx-auto">
          {schedule.map((item, i) => (
            <div
              key={item.days}
              className={`flex items-center justify-between py-5 px-6 ${
                i < schedule.length - 1 ? "border-b border-primary-foreground/15" : ""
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
    </section>
  );
};

export default HoursSection;
