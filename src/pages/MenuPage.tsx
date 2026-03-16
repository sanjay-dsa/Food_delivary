import { useState } from "react";
import { menuItems, categories } from "@/data/menu";
import FoodCard from "@/components/FoodCard";
import { motion } from "framer-motion";

const MenuPage = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground">Our Menu</h1>
          <p className="text-muted-foreground mt-3">Browse our full selection of delicious dishes</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </motion.div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No items in this category yet.</p>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
