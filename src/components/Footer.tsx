import { Instagram, Youtube, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-display font-black tracking-tighter text-rb-red italic">MV</span>
              <span className="text-2xl font-display font-bold tracking-tight">VERSTAPPEN</span>
            </div>
            <p className="text-secondary opacity-50 max-w-sm text-sm leading-relaxed mb-8">
              The official hub for 4-time Formula One World Champion Max Verstappen. Stay updated with the latest news, stats, and exclusive merchandise.
            </p>
            <div className="flex items-center gap-6">
              <Instagram className="w-6 h-6 cursor-pointer hover:text-rb-red transition-colors" />
              <Twitter className="w-6 h-6 cursor-pointer hover:text-rb-red transition-colors" />
              <Youtube className="w-6 h-6 cursor-pointer hover:text-rb-red transition-colors" />
              <Mail className="w-6 h-6 cursor-pointer hover:text-rb-red transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-rb-yellow">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm opacity-60">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#on-track" className="hover:text-white transition-colors">On Track</a></li>
              <li><a href="#off-track" className="hover:text-white transition-colors">Off Track</a></li>
              <li><a href="#helmets" className="hover:text-white transition-colors">Helmets</a></li>
              <li><a href="https://verstappen.com" className="hover:text-white transition-colors">Store</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-rb-yellow">Newsletter</h4>
            <p className="text-xs opacity-50 mb-4">Join the Orange Army for exclusive updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-rb-dark border border-white/10 px-4 py-2 text-xs w-full focus:outline-none focus:border-rb-red"
              />
              <button className="bg-rb-red px-4 py-2 text-xs font-bold uppercase">Join</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <span className="text-[10px] opacity-30 uppercase tracking-widest">© 2026 Max Verstappen. All Rights Reserved.</span>
          <div className="flex gap-8 text-[10px] opacity-30 uppercase tracking-widest">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
