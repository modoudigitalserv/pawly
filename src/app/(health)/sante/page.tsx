import { PetProfileCard } from "@/components/features/PetProfileCard";
import { HealthTimeline, HealthEvent } from "@/components/features/HealthTimeline";
import { Button } from "@/components/ui/button";
import { Plus, Download, FileText } from "lucide-react";
import Link from "next/link";

const DUMMY_EVENTS: HealthEvent[] = [
  { id: "1", date: "15 Mai 2026", type: "vaccine", title: "Vaccin CHPPi + Rage", doctor: "Dr. Amine Benali", notes: "Prochain rappel dans 1 an." },
  { id: "2", date: "02 Avril 2026", type: "treatment", title: "Vermifuge Drontal", notes: "Comprimé administré avec la nourriture." },
  { id: "3", date: "10 Janvier 2026", type: "consultation", title: "Consultation de routine", doctor: "Dr. Amine Benali", notes: "Poids idéal. Léger tartre à surveiller." },
  { id: "4", date: "10 Janvier 2026", type: "document", title: "Ordonnance - Soin dentaire", doctor: "Dr. Amine Benali" }
];

export default function SanteDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Carnet de Santé</h1>
          <p className="text-muted-foreground">Gérez le suivi médical de vos compagnons</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-xl gap-2 h-10">
            <Download className="w-4 h-4" />
            Exporter PDF
          </Button>
          <Button className="rounded-xl gap-2 h-10 shadow-lg shadow-primary/20">
            <Plus className="w-4 h-4" />
            Ajouter un animal
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <PetProfileCard 
            name="Max"
            species="Chien"
            breed="Golden Retriever"
            ageText="3 ans, 2 mois"
            weight={32.5}
            allergies={["Poulet", "Pollen"]}
          />
          
          <div className="bg-muted/50 rounded-[2rem] p-6 border border-dashed">
            <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold">Documents récents</h3>
               <Link href="#" className="text-sm text-primary font-medium hover:underline">Voir tout</Link>
            </div>
            <div className="space-y-3">
               {[1, 2].map(i => (
                 <div key={i} className="flex items-center gap-3 bg-background p-3 rounded-xl border shadow-sm">
                   <div className="bg-primary/10 p-2 rounded-lg text-primary">
                     <FileText className="w-4 h-4" />
                   </div>
                   <div className="flex-1">
                     <p className="text-sm font-semibold leading-tight">Ordonnance_Janvier.pdf</p>
                     <p className="text-xs text-muted-foreground">10 Jan 2026 • 245 KB</p>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <div className="bg-background rounded-[2rem] p-6 sm:p-8 shadow-xl border border-muted/50">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold">Historique Médical</h2>
              <Button variant="outline" size="sm" className="rounded-full gap-1">
                <Plus className="w-4 h-4" /> Ajouter
              </Button>
            </div>
            
            <HealthTimeline events={DUMMY_EVENTS} />
          </div>
        </div>
      </div>
    </div>
  );
}
