import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, UserPlus } from "lucide-react";

export default function AdminUsersPage() {
  return (
    <div className="max-w-6xl mx-auto bg-card rounded-2xl shadow-sm border-none min-h-[80vh] p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gestion des Utilisateurs</h1>
          <p className="text-sm text-muted-foreground">Consultez et gérez les comptes clients et professionnels.</p>
        </div>
        <Button className="rounded-xl shadow-md gap-2">
          <UserPlus size={16} />
          Ajouter un utilisateur
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Rechercher par nom, email..." className="pl-9 h-10 rounded-xl" />
        </div>
        <Button variant="outline" className="rounded-xl gap-2 h-10">
          <Filter size={16} /> Filtres
        </Button>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
            <tr>
              <th className="px-6 py-4 font-semibold">Utilisateur</th>
              <th className="px-6 py-4 font-semibold">Rôle</th>
              <th className="px-6 py-4 font-semibold">Date d'inscription</th>
              <th className="px-6 py-4 font-semibold">Statut</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              { id: 1, name: "Sarah Benali", email: "sarah@example.com", role: "Client", date: "01/06/2026", status: "Actif" },
              { id: 2, name: "Dr. Youssef Tazi", email: "veto.tazi@example.com", role: "Vétérinaire", date: "28/05/2026", status: "Vérifié" },
              { id: 3, name: "Karim Idrissi", email: "karim@example.com", role: "Client", date: "15/05/2026", status: "Inactif" },
              { id: 4, name: "Paw Spa Casa", email: "contact@pawspa.ma", role: "Toiletteur", date: "02/05/2026", status: "En attente" },
            ].map((user) => (
              <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-semibold">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-secondary/10 text-secondary rounded-lg font-medium text-xs">{user.role}</span>
                </td>
                <td className="px-6 py-4 text-muted-foreground">{user.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full font-medium text-xs ${
                    user.status === 'Actif' || user.status === 'Vérifié' ? 'bg-green-100 text-green-700' :
                    user.status === 'En attente' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground">
                    <MoreHorizontal size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 flex justify-between items-center text-sm text-muted-foreground">
        <span>Affichage de 4 sur 1,245 utilisateurs</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-lg" disabled>Précédent</Button>
          <Button variant="outline" size="sm" className="rounded-lg">Suivant</Button>
        </div>
      </div>
    </div>
  );
}
