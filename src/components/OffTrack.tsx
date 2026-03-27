import { motion } from "motion/react";

export default function OffTrack() {
  const campaigns = [
    { title: "Team Redline", desc: "Sim Racing & Performance", img: "https://picsum.photos/seed/sim/1200/800" },
    { title: "Red Bull Lifestyle", desc: "Performance Apparel", img: "https://picsum.photos/seed/lifestyle/1200/800" },
    { title: "Partner Shoots", desc: "Oracle & Tag Heuer", img: "https://picsum.photos/seed/partner/1200/800" },
  ];

  return (
    <section id="off-track" className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-4 italic">OFF<br />TRACK</h2>
          <p className="text-secondary max-w-md text-sm md:text-base opacity-60">
            Campaigns, shoots and other such promotional materials for fans. Exploring the world beyond the paddock.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {campaigns.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square group overflow-hidden bg-rb-dark rounded-xl"
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-black italic mb-1">{item.title}</h3>
                <p className="text-xs font-bold tracking-widest text-rb-yellow uppercase opacity-80">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
