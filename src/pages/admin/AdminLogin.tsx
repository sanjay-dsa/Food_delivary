import { useState } from "react";
import { useAdmin } from "@/context/AdminContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UtensilsCrossed, Lock } from "lucide-react";
import { Navigate } from "react-router-dom";
import { toast } from "sonner";

const AdminLogin = () => {
  const { isLoggedIn, login } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (isLoggedIn) return <Navigate to="/admin/dashboard" replace />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(email, password)) {
      toast.error("Invalid credentials. Try admin@flavorhub.com / admin123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm p-8 rounded-xl bg-card border border-border">
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
            <UtensilsCrossed className="w-7 h-7 text-primary-foreground" />
          </div>
        </div>
        <h1 className="text-2xl font-display font-bold text-foreground text-center mb-1">Admin Panel</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Sign in to manage your restaurant</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" className="w-full gap-2"><Lock className="w-4 h-4" /> Sign In</Button>
        </form>
        <p className="text-xs text-muted-foreground text-center mt-4">Demo: admin@flavorhub.com / admin123</p>
      </div>
    </div>
  );
};

export default AdminLogin;
