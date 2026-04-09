import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Import logo
import logoTeal from '@/src/Asset/logo/Promax_Logo_Landscape_Blueteel TM.png';

const navItems = [
  { name: 'About', path: '/about' },
  { name: 'Collection', path: '/collections' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Catalogue', path: '/catalogue' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-b border-brand-charcoal/5 px-6 md:px-12 py-4">
      <div className="mx-auto max-w-[1600px] flex justify-between items-center">
        <Link to="/" className="relative z-50">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center"
          >
            <img 
              src={logoTeal} 
              alt="Promax Chairs Logo" 
              className="h-10 md:h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden xl:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
                location.pathname === item.path 
                  ? 'text-brand-green' 
                  : 'text-brand-charcoal/80 hover:text-brand-green'
              }`}
            >
              {item.name}
            </Link>
          ))}
          
          <Link to="/contact" className="ml-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-brand-green text-white text-[11px] font-bold uppercase tracking-[0.2em] px-8 py-3 rounded-full flex items-center gap-2 hover:bg-brand-green/90 transition-all shadow-md"
            >
              Contact
              <ArrowRight size={14} />
            </motion.button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="xl:hidden p-2 z-50 text-brand-charcoal"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 w-full h-screen bg-white/95 backdrop-blur-2xl z-40 p-12 flex flex-col justify-center items-center gap-8 xl:hidden"
          >
            {navItems.concat({ name: 'Contact', path: '/contact' }).map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.1 }}
              >
                <Link 
                  to={item.path} 
                  className="text-4xl font-bold uppercase tracking-tighter text-brand-green hover:text-brand-gold transition-colors" 
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
            <div className="mt-12 flex flex-col items-center gap-4">
              <div className="w-12 h-[1px] bg-brand-gold" />
              <p className="text-[10px] uppercase tracking-[0.5em] text-brand-charcoal/40">Ergonomic Excellence</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
