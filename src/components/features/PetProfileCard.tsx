import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings, Info } from "lucide-react";

export interface PetProfileCardProps {
  name: string;
  species: string;
  breed: string;
  ageText: string;
  weight: number;
  imageUrl?: string;
  allergies?: string[];
}

export function PetProfileCard({
  name,
  species,
  breed,
  ageText,
  weight,
  imageUrl,
  allergies
}: PetProfileCardProps) {
  return (
    <Card className="rounded-[2rem] overflow-hidden border-none shadow-xl bg-gradient-to-br from-card to-muted/30">
      <CardContent className="p-0 relative">
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button className="w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        
        <div className="h-32 bg-primary/20 relative">
          {/* Cover background */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
        </div>
        
        <div className="px-6 pb-6 relative -mt-16">
          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end mb-6">
            <div className="w-32 h-32 rounded-[2rem] bg-background border-4 border-background shadow-lg overflow-hidden shrink-0 flex items-center justify-center text-4xl">
              {imageUrl ? (
                <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
              ) : (
                species === "Chien" ? "🐕" : species === "Chat" ? "🐈" : "🐾"
              )}
            </div>
            <div className="pb-2">
              <h2 className="text-3xl font-bold">{name}</h2>
              <p className="text-muted-foreground">{breed} • {ageText}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-background rounded-2xl p-4 shadow-sm border">
              <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Espèce</span>
              <p className="font-semibold mt-1">{species}</p>
            </div>
            <div className="bg-background rounded-2xl p-4 shadow-sm border">
              <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Poids</span>
              <p className="font-semibold mt-1">{weight} kg</p>
            </div>
            <div className="bg-background rounded-2xl p-4 shadow-sm border col-span-2">
              <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider flex items-center gap-1">
                <Info className="w-3 h-3" /> Allergies
              </span>
              <div className="flex flex-wrap gap-2 mt-2">
                {allergies && allergies.length > 0 ? (
                  allergies.map((a, i) => <Badge key={i} variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-200 border-none">{a}</Badge>)
                ) : (
                  <span className="text-sm font-medium">Aucune</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
