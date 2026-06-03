"use client";

import Link from "next/link";
import { ShoppingCart, User, Menu, Search, MapPin, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { AuthModal } from "@/components/auth/AuthModal";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl">
            <PawPrint size={24} />
          </div>
          <span className="text-2xl font-bold tracking-tight text-foreground">
            Pawly<span className="text-primary">.ma</span>
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8 relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5 group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Rechercher des croquettes, un jouet, un service..." 
            className="w-full pl-10 pr-4 py-6 rounded-full bg-muted border-transparent focus-visible:ring-primary focus-visible:bg-background transition-all"
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" className="hidden lg:flex gap-2">
            <MapPin size={18} className="text-muted-foreground" />
            <span>Casablanca</span>
          </Button>
          <Button variant="outline" size="icon" className="rounded-full relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Button>
          <AuthModal>
            <Button className="rounded-full gap-2">
              <User size={18} />
              <span>Connexion</span>
            </Button>
          </AuthModal>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart size={24} />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>
          </Button>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu size={28} />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              placeholder="Rechercher..." 
              className="w-full pl-10 rounded-xl bg-muted border-transparent"
            />
          </div>
          <nav className="flex flex-col gap-2">
            <Link href="/boutique" className="px-4 py-3 hover:bg-muted rounded-xl font-medium">Boutique</Link>
            <Link href="/services" className="px-4 py-3 hover:bg-muted rounded-xl font-medium">Services & Vétérinaires</Link>
            <Link href="/sante" className="px-4 py-3 hover:bg-muted rounded-xl font-medium">Carnet de santé</Link>
            <Link href="/communaute" className="px-4 py-3 hover:bg-muted rounded-xl font-medium">Communauté</Link>
          </nav>
          <AuthModal>
            <Button className="w-full rounded-xl mt-2 gap-2">
              <User size={18} />
              <span>Se connecter</span>
            </Button>
          </AuthModal>
        </div>
      )}

      {/* Desktop Categories Menu */}
      <div className="hidden md:block border-t border-border/40">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 h-12 text-sm font-medium text-muted-foreground">
            <Link href="/boutique" className="hover:text-primary transition-colors">Boutique Chiens & Chats</Link>
            <Link href="/services" className="hover:text-primary transition-colors flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              Réserver un Vétérinaire
            </Link>
            <Link href="/services/promeneurs" className="hover:text-primary transition-colors">Promeneurs de chiens</Link>
            <Link href="/sante" className="hover:text-primary transition-colors">Carnet de Santé Digital</Link>
            <Link href="/abonnements" className="hover:text-primary transition-colors text-primary flex gap-1 items-center">
              Abonnements <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">-20%</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
