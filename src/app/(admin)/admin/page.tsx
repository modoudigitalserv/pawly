import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShoppingBag, DollarSign, CalendarCheck } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Tableau de bord</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Revenus du jour</CardTitle>
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <DollarSign className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 450 DH</div>
            <p className="text-xs text-success mt-1 flex items-center">
              <span className="font-bold mr-1">+15%</span> par rapport à hier
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Nouveaux Utilisateurs</CardTitle>
            <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
              <Users className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+124</div>
            <p className="text-xs text-success mt-1 flex items-center">
              <span className="font-bold mr-1">+8%</span> ce mois-ci
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Commandes en attente</CardTitle>
            <div className="bg-accent/10 p-2 rounded-lg text-accent">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground mt-1">
              Nécessitent une préparation
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rendez-vous prévus</CardTitle>
            <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground mt-1">
              Pour aujourd'hui
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader>
            <CardTitle>Dernières Commandes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div>
                    <p className="font-semibold text-sm">Commande #00{i}84</p>
                    <p className="text-xs text-muted-foreground">Il y a {i} heure{i > 1 ? 's' : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{i * 240} DH</p>
                    <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium">En cours</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-none">
          <CardHeader>
            <CardTitle>Nouveaux Utilisateurs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-muted/30 rounded-xl transition-colors">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary text-sm">
                    U{i}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Utilisateur {i}</p>
                    <p className="text-xs text-muted-foreground">user{i}@example.com</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">Vérifié</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
