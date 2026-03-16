import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const OrderConfirmation = () => (
  <div className="py-24 container mx-auto px-4 text-center max-w-lg">
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.6 }}>
      <CheckCircle className="w-20 h-20 text-accent mx-auto mb-6" />
    </motion.div>
    <h1 className="text-3xl font-display font-bold text-foreground mb-4">Order Confirmed!</h1>
    <p className="text-muted-foreground mb-2">Your order has been sent to the restaurant via WhatsApp.</p>
    <p className="text-muted-foreground mb-8">You'll receive a confirmation shortly. Thank you for choosing Flavor Hub!</p>
    <div className="flex flex-col sm:flex-row gap-3 justify-center">
      <Button asChild><Link to="/menu">Order More</Link></Button>
      <Button asChild variant="outline"><Link to="/">Back to Home</Link></Button>
    </div>
  </div>
);

export default OrderConfirmation;
