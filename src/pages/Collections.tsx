import { motion } from 'motion/react';
import { CATEGORIES } from '../types';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NewArrivals from '../components/NewArrivals';

export default function Collections() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            The 2026 Collection
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            PRODUCT <br />
            <span className="font-light italic text-brand-charcoal/60">COLLECTIONS.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            Explore our diverse range of seating solutions, each meticulously designed to meet the unique demands of modern workspaces and social environments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/collections/${category.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-brand-neutral/30 mb-8 soft-touch">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-gold/10 group-hover:bg-transparent transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-brand-green/90 to-transparent">
                    <p className="text-sm text-white/80 leading-relaxed font-light">
                      {category.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold tracking-tight text-brand-green">{category.name}</h3>
                  <ArrowRight size={20} className="text-brand-gold group-hover:text-brand-green transition-colors" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      <NewArrivals />
    </div>
  );
}
