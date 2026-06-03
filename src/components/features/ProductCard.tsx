import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";

export interface ProductCardProps {
  id: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  isNew?: boolean;
  discountBadge?: string;
}

export function ProductCard({
  title,
  brand,
  price,
  originalPrice,
  rating,
  reviewsCount,
  imageUrl,
  isNew,
  discountBadge,
}: ProductCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl hover:shadow-lg transition-all duration-300 border-transparent hover:border-primary/20">
      <div className="relative aspect-square bg-muted/30 p-6 flex items-center justify-center overflow-hidden">
        {/* Placeholder image representation */}
        <div className="w-full h-full bg-card rounded-xl border border-dashed flex items-center justify-center text-muted-foreground group-hover:scale-105 transition-transform duration-500">
           {imageUrl ? <img src={imageUrl} alt={title} className="w-full h-full object-contain" /> : <span className="text-sm">Image Produit</span>}
        </div>
        
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && <Badge className="bg-secondary text-secondary-foreground">Nouveau</Badge>}
          {discountBadge && <Badge className="bg-destructive text-destructive-foreground">{discountBadge}</Badge>}
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-muted-foreground font-medium mb-1">{brand}</p>
            <h3 className="font-semibold text-foreground line-clamp-2 leading-tight min-h-[2.5rem]">
              {title}
            </h3>
          </div>
        </div>
        
        <div className="flex items-center gap-1 mb-4">
          <Star className="w-4 h-4 fill-accent text-accent" />
          <span className="text-sm font-bold">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviewsCount})</span>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-primary">{price.toFixed(2)} DH</span>
            {originalPrice && (
              <span className="text-xs text-muted-foreground line-through">{originalPrice.toFixed(2)} DH</span>
            )}
          </div>
          <Button size="icon" className="rounded-full h-10 w-10 shadow-md hover:scale-110 transition-transform">
            <ShoppingCart className="h-5 w-5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
