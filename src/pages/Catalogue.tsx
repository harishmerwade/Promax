import { motion } from 'motion/react';
import { Download, FileText, ArrowRight } from 'lucide-react';

const catalogues = [
  {
    title: 'Executive Collection 2026',
    size: '12.4 MB',
    desc: 'Our latest range of executive and leadership seating solutions.'
  },
  {
    title: 'Workstation Series',
    size: '8.2 MB',
    desc: 'Comprehensive ergonomic solutions for high-productivity environments.'
  },
  {
    title: 'Lounge & Collaborative',
    size: '15.1 MB',
    desc: 'Soft seating and reception solutions for social hubs.'
  },
  {
    title: 'Complete Product Guide',
    size: '42.8 MB',
    desc: 'The full PROMAX range, including technical specifications and customization options.'
  }
];

export default function Catalogue() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            The Full Range
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            PRODUCT <br />
            <span className="font-light italic text-brand-charcoal/60">CATALOGUE.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            Download our detailed catalogues to explore the full PROMAX collection and technical specifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {catalogues.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 rounded-[40px] bg-brand-neutral/20 border border-brand-charcoal/5 group hover:bg-brand-green hover:text-brand-white transition-all duration-500"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-brand-white flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <FileText size={32} strokeWidth={1.5} className="text-brand-green group-hover:text-brand-white" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold group-hover:text-brand-gold/60">{c.size}</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-4 text-brand-green group-hover:text-brand-white">{c.title}</h3>
              <p className="text-lg text-brand-grey leading-relaxed font-light mb-8 group-hover:text-brand-white/70">
                {c.desc}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-green text-brand-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-widest flex items-center gap-3 velvet-shadow group-hover:bg-brand-gold group-hover:text-brand-green transition-all"
              >
                Download PDF <Download size={18} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
