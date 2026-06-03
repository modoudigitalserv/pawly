import { ProductCard } from "@/components/features/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, ChevronRight } from "lucide-react";
import Link from "next/link";

// Dummy data for visual presentation
const DUMMY_PRODUCTS = [
  { id: "1", title: "Croquettes Royal Canin Maxi Adult", brand: "Royal Canin", price: 650, originalPrice: 720, rating: 4.8, reviewsCount: 124, imageUrl: "", isNew: false, discountBadge: "-10%" },
  { id: "2", title: "Arbre à chat géant 180cm", brand: "CatTree", price: 890, rating: 4.5, reviewsCount: 89, imageUrl: "", isNew: true },
  { id: "3", title: "Collier anti-puces et tiques Seresto", brand: "Seresto", price: 345, rating: 4.9, reviewsCount: 312, imageUrl: "" },
  { id: "4", title: "Jouet KONG Classic Rouge", brand: "KONG", price: 120, rating: 4.7, reviewsCount: 45, imageUrl: "" },
  { id: "5", title: "Litière agglomérante parfumée 10L", brand: "EverClean", price: 185, originalPrice: 200, rating: 4.6, reviewsCount: 67, imageUrl: "", discountBadge: "-15%" },
  { id: "6", title: "Pâtée Gourmet Gold Poulet", brand: "Gourmet", price: 15, rating: 4.4, reviewsCount: 18, imageUrl: "" },
  { id: "7", title: "Shampooing Doux Chiot & Chaton", brand: "Beaphar", price: 85, rating: 4.2, reviewsCount: 34, imageUrl: "", isNew: true },
  { id: "8", title: "Caisse de transport rigide", brand: "Ferplast", price: 290, rating: 4.8, reviewsCount: 112, imageUrl: "" },
];

export default function BoutiquePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-primary">Accueil</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-foreground font-medium">Boutique</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Boutique Pawly</h1>
          <p className="text-muted-foreground">Découvrez nos +2000 produits pour vos compagnons</p>
        </div>
        
        <div className="w-full md:w-auto flex gap-2">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Chercher une marque, un produit..." className="pl-9 h-10 rounded-xl" />
          </div>
          <Button variant="outline" className="h-10 rounded-xl gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filtres</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters (Static for now) */}
        <aside className="w-full lg:w-64 shrink-0 space-y-6 hidden lg:block">
          <div>
            <h3 className="font-semibold mb-3">Catégories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="font-medium text-primary cursor-pointer">Tous les produits</li>
              <li className="cursor-pointer hover:text-primary">Chiens (854)</li>
              <li className="cursor-pointer hover:text-primary">Chats (643)</li>
              <li className="cursor-pointer hover:text-primary">Oiseaux (124)</li>
              <li className="cursor-pointer hover:text-primary">Rongeurs (89)</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Prix (DH)</h3>
            <div className="flex items-center gap-2">
              <Input type="number" placeholder="Min" className="h-8 text-sm" />
              <span>-</span>
              <Input type="number" placeholder="Max" className="h-8 text-sm" />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {DUMMY_PRODUCTS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <Button variant="outline" className="rounded-xl px-8">Charger plus de produits</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
