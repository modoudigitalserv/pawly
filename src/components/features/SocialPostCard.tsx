import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react";

export interface SocialPostProps {
  id: string;
  authorName: string;
  authorAvatar?: string;
  petName?: string;
  timeAgo: string;
  content: string;
  imageUrl?: string;
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
}

export function SocialPostCard({
  authorName,
  authorAvatar,
  petName,
  timeAgo,
  content,
  imageUrl,
  likesCount,
  commentsCount,
  isLiked
}: SocialPostProps) {
  return (
    <Card className="rounded-[2rem] overflow-hidden border-none shadow-md mb-6 hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center gap-4 pb-4">
        <Avatar className="w-12 h-12 border-2 border-primary/20">
          <AvatarImage src={authorAvatar} alt={authorName} />
          <AvatarFallback className="bg-primary/10 text-primary font-bold">
            {authorName.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h4 className="font-bold text-foreground">
            {authorName}
            {petName && <span className="text-muted-foreground font-normal ml-1">avec {petName}</span>}
          </h4>
          <p className="text-xs text-muted-foreground">{timeAgo}</p>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </CardHeader>
      
      <CardContent className="pb-4">
        <p className="text-foreground leading-relaxed mb-4">{content}</p>
        
        {imageUrl && (
          <div className="rounded-2xl overflow-hidden bg-muted relative aspect-[4/3] w-full">
            <img src={imageUrl} alt="Post media" className="w-full h-full object-cover" />
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-0 flex items-center gap-4">
        <Button variant="ghost" className={`rounded-full gap-2 hover:bg-red-50 hover:text-red-500 ${isLiked ? 'text-red-500' : 'text-muted-foreground'}`}>
          <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500' : ''}`} />
          <span>{likesCount}</span>
        </Button>
        <Button variant="ghost" className="rounded-full gap-2 text-muted-foreground hover:bg-blue-50 hover:text-blue-500">
          <MessageCircle className="w-5 h-5" />
          <span>{commentsCount}</span>
        </Button>
        <Button variant="ghost" className="rounded-full gap-2 text-muted-foreground ml-auto hover:bg-green-50 hover:text-green-500">
          <Share2 className="w-5 h-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
