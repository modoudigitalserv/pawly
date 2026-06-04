import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, CalendarPlus } from "lucide-react";

export default function AdminServicesPage() {
  return (
    <div className="max-w-6xl mx-auto bg-card rounded-2xl shadow-sm border-none min-h-[80vh] p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Services & Rendez-vous</h1>
          <p className="text-sm text-muted-foreground">Suivez l'activité des professionnels et les réservations.</p>
        </div>
        <Button className="rounded-xl shadow-md gap-2">
          <CalendarPlus size={16} />
          Nouveau RDV Manuel
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Chercher un RDV ou un professionnel..." className="pl-9 h-10 rounded-xl" />
        </div>
        <Button variant="outline" className="rounded-xl gap-2 h-10">
          <Filter size={16} /> Statuts
        </Button>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
            <tr>
              <th className="px-6 py-4 font-semibold">Référence</th>
              <th className="px-6 py-4 font-semibold">Client</th>
              <th className="px-6 py-4 font-semibold">Professionnel</th>
              <th className="px-6 py-4 font-semibold">Date & Heure</th>
              <th className="px-6 py-4 font-semibold">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              { id: "RDV-8452", client: "Sarah Benali", pro: "Dr. Amine Benali (Vétérinaire)", date: "Aujourd'hui, 14:30", status: "Confirmé" },
              { id: "RDV-8453", client: "Karim Idrissi", pro: "Paw Spa Casa", date: "Aujourd'hui, 16:00", status: "En cours" },
              { id: "RDV-8454", client: "Nadia M.", pro: "Karim (Promeneur)", date: "Demain, 09:00", status: "En attente" },
              { id: "RDV-8455", client: "Youssef L.", pro: "Clinique VetCare", date: "05/06/2026, 10:15", status: "Annulé" },
            ].map((rdv) => (
              <tr key={rdv.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{rdv.id}</td>
                <td className="px-6 py-4 font-medium">{rdv.client}</td>
                <td className="px-6 py-4 text-muted-foreground">{rdv.pro}</td>
                <td className="px-6 py-4">{rdv.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full font-medium text-xs ${
                    rdv.status === 'Confirmé' ? 'bg-blue-100 text-blue-700' :
                    rdv.status === 'En cours' ? 'bg-green-100 text-green-700' :
                    rdv.status === 'En attente' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {rdv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
                    <MoreHorizontal size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
