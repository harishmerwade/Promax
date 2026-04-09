import { motion } from 'motion/react';
import { PRODUCTS } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function ProductShowcase() {
  return (
    <section id="collection" className="py-24 md:py-32 bg-brand-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-4 block">
              The 2026 Collection
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-brand-green">
              ENGINEERED FOR <br />
              <span className="font-light italic text-brand-charcoal/60">PERFORMANCE.</span>
            </h2>
          </div>
          <div className="text-left md:text-right w-full md:w-auto">
            <Link to="/collections" className="text-brand-charcoal/60 hover:text-brand-green text-xs md:text-sm uppercase tracking-widest mb-4 block transition-colors">View All Models</Link>
            <div className="w-16 md:w-24 h-[1px] bg-brand-charcoal/10 md:ml-auto" />
          </div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <Link to={`/collections/${product.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-neutral/40 mb-6 md:mb-8 soft-touch">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 md:top-6 md:right-6 flex flex-col items-end gap-2">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-brand-white/40 backdrop-blur-md border border-brand-white/50 flex items-center justify-center text-brand-green opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <ArrowUpRight size={20} />
                    </div>
                    {product.isNew && (
                      <span className="bg-brand-green text-brand-white text-[8px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full velvet-shadow">
                        New
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-brand-white/90 to-transparent">
                    <div className="flex flex-wrap gap-2">
                      {product.features.map(f => (
                        <span key={f} className="text-[8px] md:text-[10px] uppercase tracking-widest bg-brand-green/5 backdrop-blur-md px-3 py-1 rounded-full text-brand-green border border-brand-green/10">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[8px] md:text-[10px] font-bold tracking-[0.3em] text-brand-gold mb-2 block">
                      {product.code}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1 text-brand-green">{product.name}</h3>
                    <p className="text-xs md:text-sm text-brand-grey font-medium">{product.color}</p>
                  </div>
                  <div className="w-8 md:w-10 h-[1px] bg-brand-charcoal/10 mt-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
