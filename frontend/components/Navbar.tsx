import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { name: "Home", href: "#home" },
  { name: "Catalog", href: "#catalog" },
  { name: "Information", href: "#information" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2.5rem)] max-w-5xl -translate-x-1/2 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl border border-white/15 bg-black/50 backdrop-blur-2xl shadow-2xl transition-all duration-300">
      <div className="flex items-center justify-between">
        <a href="#" className="text-xl font-black tracking-tight text-emerald-400">Agriculteur</a>
        
        {/* Desktop Links */}
        <div className="hidden gap-8 text-sm font-bold text-slate-100 md:flex">
          {links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="relative transition-colors hover:text-emerald-400 group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-emerald-400 transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white transition hover:bg-white/10 md:hidden"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="mt-6 flex flex-col gap-3 md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center rounded-xl border border-white/5 bg-white/5 py-4 font-bold text-slate-200 transition-all hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
