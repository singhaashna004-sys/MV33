import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image - Using a high-quality F1 placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1532906607229-116f1826493d?auto=format&fit=crop&q=80&w=2000" 
          alt="Max Verstappen Racing"
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-rb-red font-display font-bold tracking-[0.2em] text-sm sm:text-base mb-4">
            2026 ORACLE RED BULL RACING DRIVER
          </h2>
          <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-display font-black leading-[0.85] mb-8">
            MAX<br />VERSTAPPEN
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mt-12">
            <div className="flex flex-col items-center">
              <span className="text-4xl sm:text-6xl font-display font-black text-rb-yellow italic">4X</span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] opacity-50 uppercase">World Champion</span>
            </div>
            <div className="w-[1px] h-12 bg-white/20 hidden sm:block" />
            <div className="flex flex-col items-center">
              <span className="text-4xl sm:text-6xl font-display font-black text-white italic">71</span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] opacity-50 uppercase">Race Wins</span>
            </div>
            <div className="w-[1px] h-12 bg-white/20 hidden sm:block" />
            <div className="flex flex-col items-center">
              <span className="text-4xl sm:text-6xl font-display font-black text-white italic">127</span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.3em] opacity-50 uppercase">Podiums</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex flex-col gap-2">
          <div className="w-20 h-[1px] bg-rb-red" />
          <span className="text-[10px] font-mono tracking-widest opacity-50 uppercase">Born: 30 Sept 1997</span>
          <span className="text-[10px] font-mono tracking-widest opacity-50 uppercase">Nationality: Dutch</span>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="flex flex-col items-end gap-2 text-right">
          <div className="w-20 h-[1px] bg-rb-yellow" />
          <span className="text-[10px] font-mono tracking-widest opacity-50 uppercase">Oracle Red Bull Racing</span>
          <span className="text-[10px] font-mono tracking-widest opacity-50 uppercase italic font-bold">#3</span>
        </div>
      </div>
    </section>
  );
}
