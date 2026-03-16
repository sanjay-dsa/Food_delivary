import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate, Link } from "react-router-dom";
import { z } from "zod";
import { toast } from "sonner";

const checkoutSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  phone: z.string().trim().min(7, "Valid phone required").max(20),
  address: z.string().trim().min(5, "Address is required").max(500),
  notes: z.string().max(500).optional(),
});

const WHATSAPP_NUMBER = "15551234567"; // shop owner's number (no + sign)

const CheckoutPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (items.length === 0) {
    return (
      <div className="py-24 text-center container mx-auto px-4">
        <h1 className="text-2xl font-display font-bold text-foreground mb-4">Nothing to checkout</h1>
        <Button asChild><Link to="/menu">Browse Menu</Link></Button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => { fieldErrors[err.path[0] as string] = err.message; });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    // Build WhatsApp message
    const orderLines = items.map(
      (i) => `• ${i.name} x${i.quantity} — $${(i.price * i.quantity).toFixed(2)}`
    );
    const message = [
      `🍽️ *New Order from Flavor Hub*`,
      ``,
      `👤 *Customer:* ${encodeURIComponent(result.data.name)}`,
      `📞 *Phone:* ${encodeURIComponent(result.data.phone)}`,
      `📍 *Address:* ${encodeURIComponent(result.data.address)}`,
      result.data.notes ? `📝 *Notes:* ${encodeURIComponent(result.data.notes)}` : "",
      ``,
      `*Order:*`,
      ...orderLines.map(encodeURIComponent),
      ``,
      `💰 *Total: $${totalPrice.toFixed(2)}*`,
    ].filter(Boolean).join("%0A");

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, "_blank");

    toast.success("Order placed! Redirecting...");
    clearCart();
    navigate("/order-confirmation");
  };

  return (
    <div className="py-12 container mx-auto px-4 max-w-2xl">
      <h1 className="text-3xl font-display font-bold text-foreground mb-8">Checkout</h1>
      <div className="mb-6 p-4 rounded-lg bg-card border border-border">
        <h3 className="font-display font-semibold text-foreground mb-3">Order Summary</h3>
        {items.map((i) => (
          <div key={i.id} className="flex justify-between text-sm py-1">
            <span className="text-muted-foreground">{i.name} x{i.quantity}</span>
            <span className="text-foreground font-medium">${(i.price * i.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="flex justify-between font-bold text-foreground mt-3 pt-3 border-t border-border">
          <span>Total</span>
          <span className="text-primary">${totalPrice.toFixed(2)}</span>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-1 block">Full Name</label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
          {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1 block">Phone Number</label>
          <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 123 4567" />
          {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1 block">Delivery Address</label>
          <Textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="123 Main St, Apt 4B" rows={3} />
          {errors.address && <p className="text-destructive text-xs mt-1">{errors.address}</p>}
        </div>
        <div>
          <label className="text-sm font-medium text-foreground mb-1 block">Notes (optional)</label>
          <Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Special instructions..." rows={2} />
        </div>
        <Button type="submit" className="w-full" size="lg">Place Order via WhatsApp</Button>
      </form>
    </div>
  );
};

export default CheckoutPage;
