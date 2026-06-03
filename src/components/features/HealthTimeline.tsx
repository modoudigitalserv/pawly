import { Calendar, Syringe, Pill, Stethoscope, FileText } from "lucide-react";

export interface HealthEvent {
  id: string;
  date: string;
  type: "vaccine" | "treatment" | "consultation" | "document";
  title: string;
  doctor?: string;
  notes?: string;
}

const TYPE_CONFIG = {
  vaccine: { icon: Syringe, color: "bg-blue-100 text-blue-600 border-blue-200" },
  treatment: { icon: Pill, color: "bg-orange-100 text-orange-600 border-orange-200" },
  consultation: { icon: Stethoscope, color: "bg-green-100 text-green-600 border-green-200" },
  document: { icon: FileText, color: "bg-purple-100 text-purple-600 border-purple-200" },
};

export function HealthTimeline({ events }: { events: HealthEvent[] }) {
  if (!events.length) {
    return <div className="text-center p-8 text-muted-foreground border border-dashed rounded-2xl">Aucun événement médical enregistré.</div>;
  }

  return (
    <div className="relative border-l-2 border-muted ml-4 md:ml-6 space-y-8 py-4">
      {events.map((event) => {
        const Config = TYPE_CONFIG[event.type];
        const Icon = Config.icon;

        return (
          <div key={event.id} className="relative pl-8 md:pl-10">
            {/* Timeline Dot */}
            <div className={`absolute -left-[17px] top-1 w-8 h-8 rounded-full border-2 flex items-center justify-center bg-background ${Config.color}`}>
              <Icon className="w-4 h-4" />
            </div>

            <div className="bg-card border rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h4 className="font-bold text-lg">{event.title}</h4>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium bg-muted/50 px-3 py-1 rounded-full w-fit">
                  <Calendar className="w-3.5 h-3.5" />
                  {event.date}
                </div>
              </div>
              
              {event.doctor && (
                <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {event.doctor}
                </p>
              )}
              
              {event.notes && (
                <p className="text-muted-foreground text-sm leading-relaxed">{event.notes}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
