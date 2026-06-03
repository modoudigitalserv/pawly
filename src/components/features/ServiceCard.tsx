import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Star, CalendarDays } from "lucide-react";

export interface ServiceCardProps {
  id: string;
  name: string;
  profession: string;
  rating: number;
  reviewsCount: number;
  location: string;
  distance: string;
  priceFrom: number;
  imageUrl: string;
  isVerified?: boolean;
}

export function ServiceCard({
  name,
  profession,
  rating,
  reviewsCount,
  location,
  distance,
  priceFrom,
  imageUrl,
  isVerified,
}: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl hover:shadow-lg transition-all duration-300 border-transparent hover:border-secondary/20">
      <CardContent className="p-0">
        <div className="flex p-4 gap-4">
          <div className="relative w-24 h-24 rounded-xl bg-muted overflow-hidden shrink-0">
             {imageUrl ? <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground border-dashed border">Photo</div>}
             {isVerified && (
               <div className="absolute bottom-1 right-1 bg-success text-success-foreground p-0.5 rounded-full" title="Profil vérifié">
                 <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
               </div>
             )}
          </div>
          
          <div className="flex-1 flex flex-col justify-between py-1">
            <div>
              <div className="flex justify-between items-start">
                <Badge variant="outline" className="mb-1 text-xs">{profession}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                  <span className="text-sm font-bold">{rating}</span>
                </div>
              </div>
              <h3 className="font-bold text-foreground text-lg leading-tight">{name}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <MapPin className="w-3 h-3" />
                <span>{location} ({distance})</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t bg-muted/20 p-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">À partir de</span>
            <span className="text-sm font-bold text-foreground">{priceFrom.toFixed(2)} DH</span>
          </div>
          <Button size="sm" variant="secondary" className="rounded-xl gap-2 font-semibold">
            <CalendarDays className="w-4 h-4" />
            Réserver
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
