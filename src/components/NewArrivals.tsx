import { motion } from 'motion/react';
import { PRODUCTS } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function NewArrivals() {
  const newProducts = PRODUCTS.filter(p => p.isNew);

  return (
    <section className="py-24 md:py-32 bg-brand-off-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-brand-gold mb-4"
            >
              <Sparkles size={16} />
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em]">
                Fresh Innovation
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-brand-green">
              NEW <br />
              <span className="font-light italic text-brand-charcoal/60">ARRIVALS.</span>
            </h2>
          </div>
          <Link 
            to="/collections" 
            className="group flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-widest text-brand-green hover:text-brand-gold transition-all"
          >
            Explore All <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <Link to={`/collections/${product.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[32px] bg-brand-white mb-6 velvet-shadow transition-transform duration-500 group-hover:-translate-y-2">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="bg-brand-green text-brand-white text-[8px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full velvet-shadow">
                      New
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-brand-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="px-2">
                  <h3 className="text-xl font-bold tracking-tight mb-1 text-brand-green group-hover:text-brand-gold transition-colors">{product.name}</h3>
                  <p className="text-xs text-brand-grey font-bold uppercase tracking-widest">{product.category}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
