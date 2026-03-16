import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { type FoodItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

interface FoodCardProps {
  item: FoodItem;
}

const FoodCard = ({ item }: FoodCardProps) => {
  const { items, addToCart, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-card rounded-lg overflow-hidden border border-border hover:shadow-lg transition-shadow"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-primary text-primary-foreground text-sm font-bold px-3 py-1 rounded-full">
          ${item.price.toFixed(2)}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-lg text-card-foreground mb-1">{item.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.description}</p>
        {quantity === 0 ? (
          <Button onClick={() => addToCart(item)} className="w-full gap-2">
            <Plus className="w-4 h-4" /> Add to Cart
          </Button>
        ) : (
          <div className="flex items-center justify-between">
            <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, quantity - 1)}>
              <Minus className="w-4 h-4" />
            </Button>
            <span className="font-bold text-lg text-foreground">{quantity}</span>
            <Button variant="outline" size="icon" onClick={() => updateQuantity(item.id, quantity + 1)}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FoodCard;
