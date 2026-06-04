import { ServiceCard } from "@/components/features/ServiceCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, SlidersHorizontal, ChevronRight } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data: professionals } = await supabase
    .from('professionals')
    .select('*, user_profiles(full_name, avatar_url, location)');

  // Mapping DB pros to UI format
  const formattedServices = professionals?.map(pro => ({
    id: pro.user_id,
    name: pro.user_profiles?.full_name || "Professionnel",
    profession: pro.profession_type === 'vet' ? 'Vétérinaire' : 'Toiletteur',
    rating: pro.rating || 4.5,
    reviewsCount: 24, // Dummy value
    location: "Casablanca", // Dummy or extract from jsonb
    distance: "3 km", // Dummy
    priceFrom: 200, // Dummy
    imageUrl: pro.user_profiles?.avatar_url || "",
    isVerified: pro.verified || false,
  })) || [];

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
        {formattedServices.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </div>
      
      {formattedServices.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Aucun professionnel disponible pour le moment.
        </div>
      )}
      
      <div className="mt-12 flex justify-center">
        <Button variant="outline" className="rounded-xl px-8">Voir plus de résultats</Button>
      </div>
    </div>
  );
}
