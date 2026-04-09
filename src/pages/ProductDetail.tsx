import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRODUCTS } from '../types';
import { ArrowLeft, ArrowRight, Shield, Zap, Award } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="pt-32 bg-brand-warm-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-6">Product Not Found</h1>
          <Link to="/collections" className="text-brand-green font-semibold uppercase tracking-widest flex items-center gap-2 justify-center">
            <ArrowLeft size={18} /> Back to Collections
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <Link to="/collections" className="text-brand-gold hover:text-brand-green font-semibold uppercase tracking-widest flex items-center gap-2 mb-12 transition-colors">
          <ArrowLeft size={18} /> Back to Collections
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[40px] overflow-hidden aspect-square bg-brand-neutral/30 velvet-shadow"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
                {product.code}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
                {product.name}
              </h1>
              <p className="text-xl text-brand-grey leading-relaxed mb-12 font-light">
                {product.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {product.features.map((f, i) => (
                  <div key={f} className="flex items-center gap-4 border-l-2 border-brand-gold/20 pl-6">
                    <span className="text-sm font-bold tracking-tight text-brand-green">{f}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-6 mb-12">
                <h4 className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-gold">Specifications</h4>
                {product.specs && Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-end border-b border-brand-charcoal/10 pb-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">{key}</span>
                    <span className="text-sm font-semibold text-brand-green">{value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-brand-green text-brand-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-widest flex items-center gap-3 velvet-shadow hover:bg-brand-gold transition-all"
                >
                  Request Quote <ArrowRight size={18} />
                </motion.button>
                <motion.button
                  whileHover={{ opacity: 1, borderColor: '#144444', color: '#144444' }}
                  className="px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-widest border border-brand-charcoal/20 text-brand-charcoal/60 transition-all"
                >
                  Download Specs
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
