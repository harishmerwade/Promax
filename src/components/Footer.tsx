import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-off-white text-brand-charcoal pt-24 md:pt-32 pb-12 border-t border-brand-charcoal/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24 md:mb-32">
          <div className="lg:col-span-5 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6 md:mb-8 text-brand-green">
              PROMAX<span className="font-light text-brand-charcoal">CHAIRS</span>
            </h2>
            <p className="text-base md:text-lg text-brand-grey font-light max-w-sm mx-auto lg:mx-0 mb-8 md:mb-12">
              Crafting the future of workspace comfort through design-led ergonomic excellence.
            </p>
            <div className="flex justify-center lg:justify-start gap-4 md:gap-6">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#C5A059', borderColor: '#C5A059' }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-brand-charcoal/10 flex items-center justify-center text-brand-charcoal/60 transition-all"
                >
                  <Icon size={18} className="md:w-5 md:h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12 text-center sm:text-left">
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold mb-6 md:mb-8">Collection</h4>
              <ul className="space-y-3 md:space-y-4 text-xs md:text-sm font-medium text-brand-charcoal/80">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Aero-Luxe</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Velvet-Touch</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Zenith-Pro</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold mb-6 md:mb-8">Company</h4>
              <ul className="space-y-3 md:space-y-4 text-xs md:text-sm font-medium text-brand-charcoal/80">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Innovation</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Careers</a></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold mb-6 md:mb-8">Support</h4>
              <ul className="space-y-3 md:space-y-4 text-xs md:text-sm font-medium text-brand-charcoal/80">
                <li><a href="#" className="hover:text-brand-gold transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-brand-gold transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[8px] md:text-[10px] uppercase tracking-widest text-brand-charcoal/40 text-center md:text-left">
            © 2026 PROMAX CHAIRS. ALL RIGHTS RESERVED.
          </p>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.1, backgroundColor: '#144444', color: '#FFFFFF' }}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-charcoal/5 border border-brand-charcoal/10 flex items-center justify-center text-brand-charcoal hover:bg-brand-green hover:text-brand-white transition-all"
          >
            <ArrowUp size={18} className="md:w-5 md:h-5" />
          </motion.button>
          <div className="flex gap-6 md:gap-8 text-[8px] md:text-[10px] uppercase tracking-widest text-brand-charcoal/40">
            <a href="#" className="hover:text-brand-charcoal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-charcoal transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
