import { motion } from "motion/react";

export default function Helmets() {
  const helmets = [
    { name: "2025 Season", type: "Main" },
    { name: "Monaco Special", type: "Limited" },
    { name: "Dutch Lion", type: "Home" },
    { name: "Gold Edition", type: "Champion" },
  ];

  return (
    <section id="helmets" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black mb-4 italic">HELMET HALL OF FAME</h2>
          <p className="text-secondary max-w-2xl mx-auto text-sm opacity-60 uppercase tracking-widest">
            From the iconic Lion to innovative one-off designs, Max has always been passionate about designing memorable helmets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {helmets.map((helmet, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group h-[400px] bg-rb-dark border border-white/5 flex items-center justify-center overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-radial-gradient from-rb-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Mock Helmet Image - Using high-quality placeholder */}
              <img 
                src={`https://picsum.photos/seed/helmet-${idx}/600/600`} 
                alt={helmet.name}
                className="w-64 h-64 object-contain z-10 group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              <div className="absolute bottom-8 left-8 text-left z-20">
                <span className="text-[10px] font-bold tracking-[0.4em] text-rb-red uppercase mb-2 block">{helmet.type}</span>
                <h3 className="text-3xl font-black italic">{helmet.name}</h3>
              </div>
              
              <div className="absolute top-8 right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  +
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
