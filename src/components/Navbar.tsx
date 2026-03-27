import { motion } from "motion/react";
import { Menu, X, Instagram, Youtube, Twitter } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "On Track", href: "#on-track" },
    { name: "Off Track", href: "#off-track" },
    { name: "Helmets", href: "#helmets" },
    { name: "Store", href: "https://verstappen.com", external: true },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-display font-black tracking-tighter text-rb-red italic">MV</span>
          <span className="text-xl font-display font-bold tracking-tight">VERSTAPPEN</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.external ? "_blank" : "_self"}
              className="text-sm font-medium uppercase tracking-widest hover:text-rb-red transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Socials & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4 border-l border-white/20 pl-4">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-rb-red transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-rb-red transition-colors" />
            <Youtube className="w-5 h-5 cursor-pointer hover:text-rb-red transition-colors" />
          </div>
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full bg-black border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-display font-bold uppercase tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
