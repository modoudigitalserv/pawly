import Link from "next/link";
import { PawPrint, MapPin, Mail, Phone, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted pt-16 pb-8 border-t">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary text-primary-foreground p-2 rounded-xl">
                <PawPrint size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-foreground">
                Pawly<span className="text-primary">.ma</span>
              </span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-sm">
              La première Super-App au Maroc dédiée au bien-être de vos animaux de compagnie. Tout ce dont vous avez besoin, en un seul endroit.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="w-10 h-10 bg-background rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-md transition-all">
                <Globe size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Boutique</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="/boutique/chiens" className="hover:text-primary transition-colors">Pour Chiens</Link></li>
              <li><Link href="/boutique/chats" className="hover:text-primary transition-colors">Pour Chats</Link></li>
              <li><Link href="/boutique/nouveautes" className="hover:text-primary transition-colors">Nouveautés</Link></li>
              <li><Link href="/abonnements" className="hover:text-primary transition-colors">Abonnements Croquettes</Link></li>
              <li><Link href="/promotions" className="hover:text-primary transition-colors">Promotions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Services</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><Link href="/services/veterinaires" className="hover:text-primary transition-colors">Vétérinaires</Link></li>
              <li><Link href="/services/toiletteurs" className="hover:text-primary transition-colors">Toiletteurs</Link></li>
              <li><Link href="/services/promeneurs" className="hover:text-primary transition-colors">Promeneurs</Link></li>
              <li><Link href="/sante" className="hover:text-primary transition-colors">Carnet de santé</Link></li>
              <li><Link href="/teleconsultation" className="hover:text-primary transition-colors">Téléconsultation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground">Contact</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Casablanca, Maroc</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+212 5 00 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>contact@pawly.ma</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Pawly.ma. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/confidentialite" className="hover:text-primary transition-colors">Politique de confidentialité</Link>
            <Link href="/cgv" className="hover:text-primary transition-colors">CGV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
