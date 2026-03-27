import { motion } from "motion/react";

export default function OnTrack() {
  const results = [
    { race: "Bahrain GP", pos: "P1", year: "2025" },
    { race: "Saudi Arabian GP", pos: "P1", year: "2025" },
    { race: "Australian GP", pos: "P1", year: "2025" },
    { race: "Japanese GP", pos: "P1", year: "2025" },
  ];

  return (
    <section id="on-track" className="py-24 px-6 bg-rb-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-black mb-4 italic">ON<br />TRACK</h2>
            <p className="text-secondary max-w-md text-sm md:text-base opacity-60">
              Most recent results, career stats and photos from trackside. Dominating the grid with Oracle Red Bull Racing.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-rb-red hover:text-white transition-all">
              View Full Stats
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {results.map((res, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="group relative aspect-[4/5] bg-black border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
              <img 
                src={`https://picsum.photos/seed/f1-${idx}/800/1000`} 
                alt={res.race}
                className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <span className="text-rb-red font-bold text-xs tracking-widest uppercase mb-1 block">{res.year}</span>
                <h3 className="text-2xl font-black italic leading-tight">{res.race}</h3>
                <span className="text-4xl font-display font-black text-rb-yellow mt-2 block">{res.pos}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
