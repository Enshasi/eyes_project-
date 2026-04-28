import { motion } from 'motion/react';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] px-12 py-8 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 bg-gradient-to-br from-white to-gray-500 rounded-sm transform rotate-45 flex items-center justify-center">
          <div className="w-4 h-4 bg-luxury-black rounded-sm"></div>
        </div>
        <span className="text-xs font-bold tracking-[0.4em] uppercase opacity-90 font-display">NEBULA</span>
      </div>

      <nav className="hidden md:flex items-center gap-10">
        {['Overview', 'Engineering', 'Design', 'Journal'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-[10px] uppercase tracking-[0.2em] font-medium text-white/40 hover:text-white transition-opacity duration-300"
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-6">
        <button className="px-5 py-2 glass-light rounded-full text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors">
          Build Your Own
        </button>
        <button className="md:hidden p-2 glass-light rounded-lg text-white/80">
          <Menu size={18} strokeWidth={1.5} />
        </button>
      </div>
    </motion.header>
  );
}
