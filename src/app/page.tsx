"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Stethoscope, MapPin, Search, ArrowRight, Heart, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-24 pb-32">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-20 pointer-events-none">
          <div className="w-[800px] h-[800px] rounded-full bg-primary blur-3xl mix-blend-multiply" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          
          <div className="flex-1 text-center lg:text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="secondary" className="mb-4 px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary border-primary/20">
                La 1ère Super-App Animalière au Maroc 🇲🇦
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                Tout pour votre <span className="text-primary">compagnon</span> en un seul endroit
              </h1>
            </motion.div>
            
            <motion.p 
              className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Achetez les meilleurs produits, consultez un vétérinaire, trouvez un toiletteur ou un promeneur de chien près de chez vous et gérez la santé de votre animal depuis une seule application.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Acheter maintenant
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2 hover:bg-secondary/10 hover:text-secondary hover:border-secondary transition-colors">
                <Stethoscope className="mr-2 h-5 w-5" />
                Trouver un vétérinaire
              </Button>
            </motion.div>
            
            <motion.div 
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm font-medium text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link href="/services/toiletteurs" className="hover:text-primary underline-offset-4 hover:underline">Réserver un toiletteur</Link>
              <span className="w-1.5 h-1.5 rounded-full bg-border" />
              <Link href="/abonnements" className="hover:text-primary underline-offset-4 hover:underline">Découvrir les abonnements</Link>
              <span className="w-1.5 h-1.5 rounded-full bg-border" />
              <Link href="/profil" className="hover:text-primary underline-offset-4 hover:underline">Créer le profil de mon animal</Link>
            </motion.div>
          </div>

          <motion.div 
            className="flex-1 relative w-full max-w-lg mx-auto lg:max-w-none"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="aspect-square bg-gradient-to-tr from-accent/40 to-primary/20 rounded-full absolute inset-0 blur-3xl transform -rotate-12" />
            {/* Visual Placeholder for Hero Image */}
            <div className="relative aspect-[4/3] w-full rounded-[2.5rem] bg-card border-8 border-white/50 shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center glassmorphism">
               <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                 <Heart className="w-12 h-12 text-primary" />
               </div>
               <h3 className="text-2xl font-bold mb-2">Application Mobile</h3>
               <p className="text-muted-foreground mb-6">L'expérience complète dans votre poche.</p>
               <div className="flex gap-4">
                 <div className="h-12 w-32 bg-zinc-900 rounded-xl" />
                 <div className="h-12 w-32 bg-zinc-900 rounded-xl" />
               </div>
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              className="absolute -top-6 -right-6 bg-card p-4 rounded-2xl shadow-xl border flex items-center gap-4"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                <Stethoscope className="text-success w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">Vétérinaire dispo</p>
                <p className="text-xs text-muted-foreground">Dans 15 min</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* SEARCH SERVICES SECTION */}
      <section className="container mx-auto px-4 -mt-12 relative z-20">
        <Card className="rounded-3xl shadow-xl border-none overflow-hidden">
          <CardContent className="p-2 sm:p-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Que cherchez-vous ? (Croquettes, Vaccin...)" className="h-14 pl-12 rounded-2xl border-none bg-muted/50 text-base" />
              </div>
              <div className="flex-1 relative hidden md:block">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Où ? (Casablanca, Rabat...)" className="h-14 pl-12 rounded-2xl border-none bg-muted/50 text-base" />
              </div>
              <Button size="lg" className="h-14 rounded-2xl px-8 text-base">Rechercher</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Catégories Populaires</h2>
            <p className="text-muted-foreground text-lg">Tout ce qu'il faut pour vos compagnons</p>
          </div>
          <Link href="/boutique" className="hidden sm:flex items-center text-primary font-medium hover:underline underline-offset-4">
            Voir tout <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {[
            { name: "Chiens", icon: "🐕", color: "bg-orange-100 text-orange-600" },
            { name: "Chats", icon: "🐈", color: "bg-blue-100 text-blue-600" },
            { name: "Oiseaux", icon: "🦜", color: "bg-green-100 text-green-600" },
            { name: "Poissons", icon: "🐠", color: "bg-cyan-100 text-cyan-600" },
            { name: "Rongeurs", icon: "🐹", color: "bg-yellow-100 text-yellow-600" },
            { name: "Reptiles", icon: "🦎", color: "bg-emerald-100 text-emerald-600" },
          ].map((cat, i) => (
            <Link href={`/boutique/${cat.name.toLowerCase()}`} key={i}>
              <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-transparent hover:border-primary/20 h-full">
                <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${cat.color}`}>
                    {cat.icon}
                  </div>
                  <span className="font-semibold">{cat.name}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* PROXIMITY SERVICES SECTION */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Services près de chez vous</h2>
            <p className="text-muted-foreground text-lg">Trouvez un professionnel de confiance près de chez vous en quelques secondes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Vétérinaires", desc: "Consultations et urgences", icon: Stethoscope, color: "text-success" },
              { title: "Promeneurs", desc: "Balades quotidiennes", icon: MapPin, color: "text-secondary" },
              { title: "Toiletteurs", desc: "Soins et beauté", icon: Star, color: "text-primary" },
              { title: "Pet Sitters", desc: "Garde à domicile", icon: Heart, color: "text-accent" },
            ].map((service, i) => (
              <Card key={i} className="hover:shadow-lg transition-all cursor-pointer overflow-hidden group">
                <CardContent className="p-0">
                  <div className="p-6">
                    <div className="w-12 h-12 bg-background rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:scale-110 transition-transform">
                      <service.icon className={`w-6 h-6 ${service.color}`} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.desc}</p>
                  </div>
                  <div className="bg-muted px-6 py-4 flex items-center justify-between">
                    <span className="text-sm font-medium">Réserver</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* HEALTH RECORD PROMO */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-primary text-primary-foreground rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
          
          <div className="flex-1 space-y-6 relative z-10">
            <Badge variant="outline" className="text-primary-foreground border-primary-foreground/30 bg-white/10">Carnet de santé digital</Badge>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Gardez un œil sur la santé de votre animal</h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl">
              Suivi des vaccins, rappels de traitements, ordonnances numérisées et historique des consultations. Le tout 100% gratuit.
            </p>
            <ul className="space-y-3 pt-4">
              {["Rappels automatiques par SMS/Push", "Partage facile avec le vétérinaire", "Suivi de la courbe de poids"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Star className="w-3 h-3 text-white" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-6">
              <Button size="lg" variant="secondary" className="rounded-full px-8 h-14 text-primary font-bold hover:scale-105 transition-transform">
                Créer un profil gratuitement
              </Button>
            </div>
          </div>

          <div className="flex-1 w-full relative z-10 flex justify-center">
            <div className="bg-white/10 p-4 rounded-[2.5rem] backdrop-blur-md border border-white/20 shadow-2xl w-full max-w-sm transform rotate-3">
              <div className="bg-background text-foreground rounded-3xl p-6 shadow-inner">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center text-2xl">🐕</div>
                  <div>
                    <h4 className="font-bold text-xl">Max</h4>
                    <p className="text-muted-foreground text-sm">Golden Retriever • 3 ans</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-red-50 text-red-700 rounded-xl">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5" />
                      <span className="font-medium">Rappel Vaccin CHPPi</span>
                    </div>
                    <span className="font-bold">Aujourd'hui</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-xl">
                    <div className="flex items-center gap-3">
                      <Heart className="w-5 h-5 text-muted-foreground" />
                      <span>Traitement Puces</span>
                    </div>
                    <span className="text-muted-foreground">Dans 12 jours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
