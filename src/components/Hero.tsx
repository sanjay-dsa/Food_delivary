import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Hero = () => (
  <section className="relative min-h-[85vh] flex items-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&h=900&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-foreground/60" />
    </div>
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        <span className="inline-block bg-primary/20 text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-primary/30">
          🔥 Free delivery on orders over $30
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-background leading-tight mb-6">
          Flavors That Tell a <span className="text-primary">Story</span>
        </h1>
        <p className="text-lg md:text-xl text-background/80 mb-8 max-w-lg font-body">
          Fresh ingredients, bold recipes, and unforgettable taste — delivered straight to your door.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button asChild size="lg" className="gap-2 text-base">
            <Link to="/menu">
              Explore Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base bg-background/10 text-background border-background/30 hover:bg-background/20">
            <Link to="/about">Our Story</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
