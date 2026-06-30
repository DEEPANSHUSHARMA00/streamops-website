import { useState } from 'react';
import { Button } from '../ui/Button';
import { Activity, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#problems", label: "Problems" },
    { href: "#audit", label: "Audit" },
    { href: "#services", label: "Services" },
    { href: "#partners", label: "Partners" },
    { href: "#process", label: "Process" },
    { href: "#intelligence", label: "Intelligence" },
    { href: "#leadership", label: "Leadership" },
    { href: "#contact", label: "Contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-b-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer z-50 relative">
            <Activity className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight text-textBase">
              StreamOps<span className="text-primary font-normal">Intelligence</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-textMuted hover:text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <a href="#contact">
              <Button size="sm">Book Diagnostic Call</Button>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center z-50 relative">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-textMuted hover:text-textBase focus:outline-none p-2"
              aria-label="Toggle mobile menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-0 left-0 w-full h-screen bg-background/95 backdrop-blur-3xl pt-24 px-6 flex flex-col gap-6"
          >
            <div className="flex flex-col space-y-6 text-center">
              {links.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-medium text-textBase hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/10 flex flex-col items-center">
              <a href="#contact" onClick={() => setIsOpen(false)} className="w-full">
                <Button size="lg" className="w-full">Book Diagnostic Call</Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
