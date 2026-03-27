import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";

export default function ShopCTA() {
  return (
    <section className="py-32 px-6 bg-rb-red relative overflow-hidden">
      {/* Decorative Text Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
        <span className="text-[20vw] font-black italic whitespace-nowrap">WORLD CHAMPION</span>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-8xl font-black mb-8 italic leading-none">
            CELEBRATE THE<br />VICTORY.
          </h2>
          <p className="text-lg md:text-xl font-medium mb-12 opacity-90 max-w-2xl mx-auto">
            Get the official 4X World Champion collection. Designed for the fans who never stopped believing. Wear it, frame it, treasure it forever.
          </p>
          <a 
            href="https://verstappen.com" 
            target="_blank"
            className="inline-flex items-center gap-4 px-12 py-5 bg-white text-rb-red font-black text-lg uppercase italic tracking-tighter hover:scale-105 transition-transform"
          >
            <ShoppingBag className="w-6 h-6" />
            Visit the store
          </a>
        </motion.div>
      </div>
    </section>
  );
}
