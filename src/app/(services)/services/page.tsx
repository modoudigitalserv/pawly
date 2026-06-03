import { ServiceCard } from "@/components/features/ServiceCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, SlidersHorizontal, ChevronRight } from "lucide-react";
import Link from "next/link";

const DUMMY_SERVICES = [
  { id: "1", name: "Dr. Amine Benali", profession: "Vétérinaire", rating: 4.9, reviewsCount: 128, location: "Casablanca, Maarif", distance: "2 km", priceFrom: 200, imageUrl: "", isVerified: true },
  { id: "2", name: "Clinique VetCare", profession: "Clinique Vétérinaire", rating: 4.7, reviewsCount: 342, location: "Casablanca, Bourgogne", distance: "4 km", priceFrom: 250, imageUrl: "", isVerified: true },
  { id: "3", name: "Paw Spa & Grooming", profession: "Toiletteur", rating: 4.8, reviewsCount: 89, location: "Casablanca, Gauthier", distance: "3.5 km", priceFrom: 150, imageUrl: "", isVerified: true },
  { id: "4", name: "Karim El Idrissi", profession: "Promeneur de chiens", rating: 5.0, reviewsCount: 45, location: "Casablanca, Anfa", distance: "1 km", priceFrom: 80, imageUrl: "" },
  { id: "5", name: "Dog Training Center", profession: "Éducateur Canin", rating: 4.6, reviewsCount: 67, location: "Casablanca, Bouskoura", distance: "15 km", priceFrom: 300, imageUrl: "", isVerified: true },
  { id: "6", name: "Nadia Pet Sitter", profession: "Pet Sitter", rating: 4.9, reviewsCount: 112, location: "Rabat, Agdal", distance: "85 km", priceFrom: 100, imageUrl: "" },
];

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary">Accueil</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground font-medium">Services & Vétérinaires</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Trouvez le bon professionnel</h1>
          <p className="text-muted-foreground">Vétérinaires, toiletteurs, promeneurs... Réservez en ligne.</p>
        </div>
      </div>

      <div className="bg-muted/50 p-4 sm:p-6 rounded-3xl mb-12 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input placeholder="Spécialité, nom..." className="pl-11 h-14 rounded-2xl bg-background border-none shadow-sm text-base" />
        </div>
        <div className="flex-1 relative">
          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input placeholder="Où ? (Ville, quartier)" className="pl-11 h-14 rounded-2xl bg-background border-none shadow-sm text-base" defaultValue="Casablanca" />
        </div>
        <Button size="lg" className="h-14 rounded-2xl px-8 text-base shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
          Rechercher
        </Button>
      </div>

      <div className="flex gap-4 mb-8 overflow-x-auto pb-4 hide-scrollbar">
        {["Tous", "Vétérinaires", "Toiletteurs", "Promeneurs", "Pet Sitters", "Éducateurs", "Pensions"].map((cat, i) => (
          <Button key={i} variant={i === 0 ? "default" : "outline"} className="rounded-full shrink-0">
            {cat}
          </Button>
        ))}
        <Button variant="outline" className="rounded-full shrink-0 gap-2 ml-auto">
          <SlidersHorizontal className="w-4 h-4" /> Filtres
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {DUMMY_SERVICES.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>
      
      <div className="mt-12 flex justify-center">
        <Button variant="outline" className="rounded-xl px-8">Voir plus de résultats</Button>
      </div>
    </div>
  );
}
