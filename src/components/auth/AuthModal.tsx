"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PawPrint, Mail } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function AuthModal({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const supabase = createClient();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` }
        });
        if (error) throw error;
        alert("Consultez vos emails pour confirmer votre compte !");
      }
      setIsOpen(false);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple' | 'facebook') => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      if (error) throw error;
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Base UI uses the 'render' prop instead of 'asChild' */}
      <DialogTrigger render={children as React.ReactElement} />
      <DialogContent className="sm:max-w-md border-none shadow-2xl rounded-3xl overflow-hidden p-0">
        <div className="flex flex-col">
          <div className="bg-primary/10 p-8 flex flex-col items-center justify-center text-center">
             <div className="bg-primary text-primary-foreground p-3 rounded-2xl mb-4 shadow-lg">
                <PawPrint size={32} />
             </div>
             <DialogTitle className="text-2xl font-bold">
               {isLogin ? "Bon retour parmi nous" : "Créer un compte Pawly"}
             </DialogTitle>
             <DialogDescription className="mt-2 text-base">
               La Super-App de votre compagnon vous attend.
             </DialogDescription>
          </div>
          
          <div className="p-8">
            <div className="flex flex-col gap-3 mb-6">
              <Button variant="outline" className="h-12 rounded-xl text-base gap-3 hover:bg-muted" onClick={() => handleOAuth('google')}>
                <svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Continuer avec Google
              </Button>
            </div>
            
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-2 text-muted-foreground">Ou avec votre email</span></div>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg text-center font-medium">{error}</div>}
              <div className="space-y-2">
                <Input 
                  type="email" 
                  placeholder="votre@email.com" 
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="h-12 rounded-xl" required
                />
              </div>
              <div className="space-y-2">
                <Input 
                  type="password" 
                  placeholder="Mot de passe" 
                  value={password} onChange={e => setPassword(e.target.value)}
                  className="h-12 rounded-xl" required
                />
              </div>
              <Button type="submit" className="w-full h-12 rounded-xl text-base shadow-lg shadow-primary/25" disabled={loading}>
                {loading ? "Chargement..." : (isLogin ? "Se connecter" : "S'inscrire")}
              </Button>
            </form>

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">
                {isLogin ? "Nouveau sur Pawly ?" : "Déjà un compte ?"}
              </span>
              <button 
                type="button" 
                onClick={() => { setIsLogin(!isLogin); setError(null); }}
                className="ml-2 font-bold text-primary hover:underline"
              >
                {isLogin ? "Créer un compte" : "Se connecter"}
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
