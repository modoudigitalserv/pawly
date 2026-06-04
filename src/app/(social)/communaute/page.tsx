import { SocialPostCard, SocialPostProps } from "@/components/features/SocialPostCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Image as ImageIcon, Video, Calendar, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

export default async function CommunautePage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from('posts')
    .select('*, user_profiles(full_name, avatar_url)')
    .order('created_at', { ascending: false });

  const formattedPosts: SocialPostProps[] = posts?.map(post => ({
    id: post.id,
    authorName: post.user_profiles?.full_name || "Utilisateur Pawly",
    petName: post.pet_id ? "Compagnon" : undefined,
    timeAgo: new Date(post.created_at).toLocaleDateString(), // Simple format for now
    content: post.content,
    likesCount: post.likes_count || 0,
    commentsCount: post.comments_count || 0,
    isLiked: false,
  })) || [];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Sidebar - Profile & Navigation */}
        <div className="hidden md:block w-64 shrink-0 space-y-6">
          <div className="bg-card rounded-[2rem] p-6 shadow-md border-none text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-background shadow-lg">
              <AvatarImage src="" />
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">SM</AvatarFallback>
            </Avatar>
            <h3 className="font-bold text-lg">Sarah M.</h3>
            <p className="text-muted-foreground text-sm mb-4">Pet Parent passionnée</p>
            <div className="flex justify-around text-center border-t pt-4">
              <div>
                <p className="font-bold text-foreground">14</p>
                <p className="text-xs text-muted-foreground">Amis</p>
              </div>
              <div>
                <p className="font-bold text-foreground">5</p>
                <p className="text-xs text-muted-foreground">Posts</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card rounded-[2rem] p-6 shadow-md border-none space-y-2">
            <h4 className="font-bold mb-4 px-2">Raccourcis</h4>
            <Button variant="ghost" className="w-full justify-start rounded-xl font-medium">🐾 Mes Animaux</Button>
            <Button variant="ghost" className="w-full justify-start rounded-xl font-medium">👥 Groupes</Button>
            <Button variant="ghost" className="w-full justify-start rounded-xl font-medium">📅 Événements locaux</Button>
            <Button variant="ghost" className="w-full justify-start rounded-xl font-medium">🔖 Sauvegardes</Button>
          </div>
        </div>

        {/* Main Feed */}
        <div className="flex-1 max-w-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Communauté Pawly</h1>
            <p className="text-muted-foreground">Partagez, échangez et demandez conseil aux autres passionnés.</p>
          </div>

          {/* Create Post Composer */}
          <div className="bg-card rounded-[2rem] p-4 sm:p-6 shadow-md border-none mb-8">
            <div className="flex gap-4 mb-4">
              <Avatar className="w-10 h-10 border">
                <AvatarFallback className="bg-primary/10 text-primary">SM</AvatarFallback>
              </Avatar>
              <Input 
                placeholder="Partagez un moment avec votre animal, posez une question..." 
                className="bg-muted/50 border-none rounded-full h-12 px-6 text-base"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t">
              <div className="flex gap-1 sm:gap-2">
                <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground hover:text-primary">
                  <ImageIcon className="w-4 h-4 mr-2" /> Photo
                </Button>
                <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground hover:text-primary">
                  <Video className="w-4 h-4 mr-2" /> Vidéo
                </Button>
                <Button variant="ghost" size="sm" className="hidden sm:flex rounded-full text-muted-foreground hover:text-primary">
                  <Calendar className="w-4 h-4 mr-2" /> Événement
                </Button>
              </div>
              <Button className="rounded-full px-6 shadow-md shadow-primary/20">
                Publier
              </Button>
            </div>
          </div>

          {/* Feed Filter */}
          <div className="flex items-center gap-4 mb-6">
            <Button variant="secondary" className="rounded-full gap-2">
              <Sparkles className="w-4 h-4 text-accent fill-accent" /> Pour Vous
            </Button>
            <Button variant="ghost" className="rounded-full">Abonnements</Button>
            <Button variant="ghost" className="rounded-full">Conseils Vétérinaires</Button>
          </div>

          {/* Posts List */}
          <div className="space-y-6">
            {formattedPosts.map((post) => (
              <SocialPostCard key={post.id} {...post} />
            ))}
          </div>
          
          {formattedPosts.length === 0 && (
             <div className="text-center py-12 text-muted-foreground">
               Aucune publication pour le moment.
             </div>
          )}
          
          <div className="mt-8 text-center pb-8">
            <Button variant="outline" className="rounded-xl px-8">Charger plus de publications</Button>
          </div>
        </div>

        {/* Right Sidebar - Trending / Suggestions */}
        <div className="hidden lg:block w-72 shrink-0 space-y-6">
          <div className="bg-card rounded-[2rem] p-6 shadow-md border-none">
            <h4 className="font-bold mb-4">Tendances</h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Casablanca • Populaire</p>
                <p className="font-semibold text-sm">#PlageDesChiens</p>
                <p className="text-xs text-muted-foreground">1.2k posts</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Santé • Conseil</p>
                <p className="font-semibold text-sm">#ChaleurEstivale</p>
                <p className="text-xs text-muted-foreground">856 posts</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-[2rem] p-6 border border-primary/20">
             <h4 className="font-bold text-primary mb-2">Pawly Premium</h4>
             <p className="text-sm text-muted-foreground mb-4">Débloquez des consultations vidéo illimitées avec nos vétérinaires.</p>
             <Button className="w-full rounded-xl">Découvrir</Button>
          </div>
        </div>

      </div>
    </div>
  );
}
