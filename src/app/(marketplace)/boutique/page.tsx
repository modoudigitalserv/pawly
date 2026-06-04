import { ProductCard } from "@/components/features/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, ChevronRight } from "lucide-react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function BoutiquePage() {
  const supabase = await createClient();
  const { data: products, error } = await supabase.from('products').select('*, product_categories(name)');

  // Mapping DB products to UI Card format
  const formattedProducts = products?.map(p => ({
    id: p.id,
    title: p.title,
    brand: p.product_categories?.name || "Général",
    price: p.price,
    rating: 4.5, // Dummy value for UI testing
    reviewsCount: 12, // Dummy value
    imageUrl: p.images && p.images.length > 0 ? p.images[0] : "",
    isNew: true,
  })) || [];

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
          <p className="text-muted-foreground">Découvrez nos {formattedProducts.length > 0 ? formattedProducts.length : '+2000'} produits pour vos compagnons</p>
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
            {formattedProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          {formattedProducts.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              Aucun produit disponible pour le moment.
            </div>
          )}
          
          <div className="mt-12 flex justify-center">
            <Button variant="outline" className="rounded-xl px-8">Charger plus de produits</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
