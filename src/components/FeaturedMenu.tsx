import { menuItems } from "@/data/menu";
import FoodCard from "./FoodCard";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FeaturedMenu = () => {
  const featured = menuItems.slice(0, 6);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Menu</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">Customer Favorites</h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">Handpicked dishes loved by our regulars. Fresh, flavorful, and made with care.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/menu">View Full Menu <ArrowRight className="w-4 h-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedMenu;
