import { motion } from "framer-motion";
import { ChefHat, Leaf, Clock, Heart } from "lucide-react";

const values = [
  { icon: ChefHat, title: "Expert Chefs", desc: "Our team of experienced chefs craft each dish with precision and passion." },
  { icon: Leaf, title: "Fresh Ingredients", desc: "We source locally and use only the freshest, highest quality ingredients." },
  { icon: Clock, title: "Fast Delivery", desc: "Hot food delivered to your doorstep in 30 minutes or less." },
  { icon: Heart, title: "Made with Love", desc: "Every dish is prepared with care, like a meal from home." },
];

const AboutPage = () => (
  <div className="py-12">
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Our Story</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Flavor Hub was born from a simple idea: everyone deserves access to incredible food. Since 2020, we've been serving up bold, memorable dishes crafted from the freshest local ingredients. What started as a small kitchen has grown into a beloved community restaurant.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center p-6 rounded-lg bg-card border border-border"
          >
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <v.icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="rounded-xl overflow-hidden aspect-[16/7]">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=500&fit=crop"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  </div>
);

export default AboutPage;
