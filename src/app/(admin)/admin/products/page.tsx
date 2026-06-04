import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, MoreHorizontal, Plus, Package } from "lucide-react";

export default function AdminProductsPage() {
  return (
    <div className="max-w-6xl mx-auto bg-card rounded-2xl shadow-sm border-none min-h-[80vh] p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold">Catalogue Boutique</h1>
          <p className="text-sm text-muted-foreground">Gérez les produits, le stock et les prix.</p>
        </div>
        <Button className="rounded-xl shadow-md gap-2">
          <Plus size={16} />
          Nouveau produit
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Rechercher un produit ou un SKU..." className="pl-9 h-10 rounded-xl" />
        </div>
        <Button variant="outline" className="rounded-xl gap-2 h-10">
          <Filter size={16} /> Catégories
        </Button>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground uppercase text-xs">
            <tr>
              <th className="px-6 py-4 font-semibold">Produit</th>
              <th className="px-6 py-4 font-semibold">SKU</th>
              <th className="px-6 py-4 font-semibold">Prix</th>
              <th className="px-6 py-4 font-semibold">Stock</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {[
              { id: 1, name: "Croquettes Royal Canin Maxi", sku: "RC-MAX-15", price: 650, stock: 45 },
              { id: 2, name: "Arbre à chat géant 180cm", sku: "CAT-TREE-180", price: 890, stock: 12 },
              { id: 3, name: "Collier Seresto", sku: "SER-COL-01", price: 345, stock: 0 },
              { id: 4, name: "Jouet KONG Classic", sku: "KG-RED-M", price: 120, stock: 150 },
            ].map((product) => (
              <tr key={product.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                      <Package size={16} />
                    </div>
                    <div className="font-semibold text-foreground">{product.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted-foreground font-mono text-xs">{product.sku}</td>
                <td className="px-6 py-4 font-medium">{product.price} DH</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full font-medium text-xs ${
                    product.stock > 20 ? 'bg-green-100 text-green-700' :
                    product.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {product.stock > 0 ? `${product.stock} en stock` : 'Rupture'}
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
    </div>
  );
}
