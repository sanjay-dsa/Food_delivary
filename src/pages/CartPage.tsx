import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-24 text-center container mx-auto px-4">
        <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-display font-bold text-foreground mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Add some delicious items from our menu!</p>
        <Button asChild><Link to="/menu">Browse Menu</Link></Button>
      </div>
    );
  }

  return (
    <div className="py-12 container mx-auto px-4 max-w-3xl">
      <h1 className="text-3xl font-display font-bold text-foreground mb-8">Your Cart ({totalItems} items)</h1>
      <div className="space-y-4 mb-8">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border"
            >
              <img src={item.image} alt={item.name} className="w-20 h-20 rounded-md object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-foreground truncate">{item.name}</h3>
                <p className="text-primary font-bold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  <Minus className="w-3 h-3" />
                </Button>
                <span className="w-8 text-center font-bold text-foreground">{item.quantity}</span>
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeFromCart(item.id)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <div className="p-6 rounded-lg bg-card border border-border">
        <div className="flex justify-between text-lg font-bold text-foreground mb-4">
          <span>Total</span>
          <span className="text-primary">${totalPrice.toFixed(2)}</span>
        </div>
        <Button asChild className="w-full" size="lg">
          <Link to="/checkout">Proceed to Checkout</Link>
        </Button>
      </div>
    </div>
  );
};

export default CartPage;
