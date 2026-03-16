import { useState } from "react";
import { useAdmin, type Order } from "@/context/AdminContext";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UtensilsCrossed, LogOut, Package, ChefHat, Plus, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { type FoodItem } from "@/data/menu";
import { categories } from "@/data/menu";

type Tab = "orders" | "menu" | "add";

const statusColors: Record<Order["status"], string> = {
  Pending: "bg-warning/20 text-warning-foreground",
  Preparing: "bg-primary/20 text-primary",
  Ready: "bg-accent/20 text-accent",
  Delivered: "bg-muted text-muted-foreground",
};

const AdminDashboard = () => {
  const { isLoggedIn, logout, foods, addFood, updateFood, deleteFood, orders, updateOrderStatus } = useAdmin();
  const [tab, setTab] = useState<Tab>("orders");
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null);
  const [foodForm, setFoodForm] = useState({ name: "", description: "", price: "", category: "Burgers", image: "", isAvailable: true });

  if (!isLoggedIn) return <Navigate to="/admin" replace />;

  const todayOrders = orders.filter((o) => {
    const today = new Date();
    return o.createdAt.toDateString() === today.toDateString();
  });

  const resetForm = () => {
    setFoodForm({ name: "", description: "", price: "", category: "Burgers", image: "", isAvailable: true });
    setEditingFood(null);
  };

  const handleSaveFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodForm.name || !foodForm.price) {
      toast.error("Name and price are required");
      return;
    }
    const data = {
      name: foodForm.name,
      description: foodForm.description,
      price: parseFloat(foodForm.price),
      category: foodForm.category,
      image: foodForm.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop",
      isAvailable: foodForm.isAvailable,
    };

    if (editingFood) {
      updateFood(editingFood.id, data);
      toast.success("Food item updated!");
    } else {
      addFood(data);
      toast.success("Food item added!");
    }
    resetForm();
    setTab("menu");
  };

  const startEdit = (food: FoodItem) => {
    setFoodForm({
      name: food.name,
      description: food.description,
      price: food.price.toString(),
      category: food.category,
      image: food.image,
      isAvailable: food.isAvailable,
    });
    setEditingFood(food);
    setTab("add");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <header className="sticky top-0 z-50 bg-foreground text-background border-b">
        <div className="container mx-auto px-4 flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5" />
            <span className="font-display font-bold">Admin Panel</span>
          </div>
          <Button variant="ghost" size="sm" onClick={logout} className="text-background hover:text-background/80 hover:bg-background/10 gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
      </header>

      {/* Tabs */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex gap-2 mb-6">
          {([
            { key: "orders" as Tab, label: "Orders", icon: Package },
            { key: "menu" as Tab, label: "Menu Items", icon: ChefHat },
            { key: "add" as Tab, label: editingFood ? "Edit Item" : "Add Item", icon: Plus },
          ]).map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); if (t.key !== "add") resetForm(); }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === t.key ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Orders tab */}
        {tab === "orders" && (
          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Today's Orders ({todayOrders.length})
            </h2>
            {orders.length === 0 ? (
              <p className="text-muted-foreground">No orders yet.</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="p-4 rounded-lg bg-card border border-border">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{order.customerName}</h3>
                        <p className="text-sm text-muted-foreground">{order.customerPhone} · {order.customerAddress}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                        <Select value={order.status} onValueChange={(v) => updateOrderStatus(order.id, v as Order["status"])}>
                          <SelectTrigger className="w-[130px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {(["Pending", "Preparing", "Ready", "Delivered"] as const).map((s) => (
                              <SelectItem key={s} value={s}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {order.items.map((i, idx) => (
                        <span key={idx}>{i.name} x{i.quantity}{idx < order.items.length - 1 ? ", " : ""}</span>
                      ))}
                    </div>
                    <p className="text-sm font-bold text-primary mt-2">Total: ${order.total.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Menu tab */}
        {tab === "menu" && (
          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-4">Menu Items ({foods.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {foods.map((food) => (
                <div key={food.id} className="p-4 rounded-lg bg-card border border-border">
                  <img src={food.image} alt={food.name} className="w-full h-32 object-cover rounded-md mb-3" />
                  <h3 className="font-semibold text-foreground">{food.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">{food.description}</p>
                  <p className="text-primary font-bold mt-1">${food.price.toFixed(2)}</p>
                  <span className="text-xs text-muted-foreground">{food.category}</span>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm" className="gap-1" onClick={() => startEdit(food)}>
                      <Pencil className="w-3 h-3" /> Edit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1 text-destructive" onClick={() => { deleteFood(food.id); toast.success("Deleted"); }}>
                      <Trash2 className="w-3 h-3" /> Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add/Edit tab */}
        {tab === "add" && (
          <div className="max-w-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold text-foreground">
                {editingFood ? "Edit Food Item" : "Add New Food Item"}
              </h2>
              {editingFood && (
                <Button variant="ghost" size="sm" onClick={resetForm}><X className="w-4 h-4" /></Button>
              )}
            </div>
            <form onSubmit={handleSaveFood} className="space-y-4">
              <Input placeholder="Food Name" value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} />
              <Textarea placeholder="Description" value={foodForm.description} onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })} rows={3} />
              <Input type="number" step="0.01" placeholder="Price" value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} />
              <Select value={foodForm.category} onValueChange={(v) => setFoodForm({ ...foodForm, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.filter((c) => c !== "All").map((c) => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input placeholder="Image URL" value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} />
              <Button type="submit" className="w-full">{editingFood ? "Update Item" : "Add Item"}</Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
