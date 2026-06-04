import Link from "next/link";
import { LayoutDashboard, Users, ShoppingBag, CalendarCheck, PawPrint, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminSidebar() {
  return (
    <div className="w-64 h-screen bg-card border-r flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl">
            <PawPrint size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Pawly<span className="text-primary">Admin</span>
          </span>
        </Link>
        
        <nav className="space-y-2">
          <Link href="/admin">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-medium">
              <LayoutDashboard size={20} />
              Tableau de bord
            </Button>
          </Link>
          <Link href="/admin/users">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-medium">
              <Users size={20} />
              Utilisateurs
            </Button>
          </Link>
          <Link href="/admin/products">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-medium">
              <ShoppingBag size={20} />
              Boutique
            </Button>
          </Link>
          <Link href="/admin/services">
            <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-base font-medium">
              <CalendarCheck size={20} />
              Services & RDV
            </Button>
          </Link>
        </nav>
      </div>
      
      <div className="mt-auto p-6 border-t">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
            AD
          </div>
          <div>
            <p className="text-sm font-bold">Administrateur</p>
            <p className="text-xs text-muted-foreground">admin@pawly.ma</p>
          </div>
        </div>
        <Button variant="outline" className="w-full gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
          <LogOut size={16} />
          Déconnexion
        </Button>
      </div>
    </div>
  );
}
