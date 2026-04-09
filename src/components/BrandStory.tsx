import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function BrandStory() {
  return (
    <section className="py-20 bg-brand-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header - Compact & Centered */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-green/5 border border-brand-green/10 mb-6"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-green">
              Our Design Ethos
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-brand-charcoal mb-6"
          >
            Where Precision Meets <span className="text-brand-green">Comfort</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-brand-grey text-lg font-light leading-relaxed"
          >
            Promax chairs are engineered for the modern workspace, blending anatomical precision with artisanal craftsmanship to inspire your best work.
          </motion.p>
        </div>

        {/* Creative Grid - Compact & Attractive */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Feature - Large */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7 group relative overflow-hidden rounded-2xl bg-brand-neutral aspect-[16/10] md:aspect-auto"
          >
            <img
              src="https://picsum.photos/seed/promax-office-1/1200/800"
              alt="Modern Workspace"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-bold mb-2">Anatomical Precision</h3>
              <p className="text-white/80 text-sm max-w-md">Every curve is designed to support your body's natural movement throughout the day.</p>
            </div>
          </motion.div>

          {/* Secondary Features - Stacked */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 group relative overflow-hidden rounded-2xl bg-brand-green p-8 text-white"
            >
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Artisanal Craft</h3>
                  <p className="text-white/70 font-light leading-relaxed">
                    Hand-stitched leather and precision-milled components define our commitment to quality.
                  </p>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase mt-6 group/btn">
                  Explore Craft <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex-1 group relative overflow-hidden rounded-2xl bg-brand-neutral"
            >
              <img
                src="https://picsum.photos/seed/promax-detail-3/800/600"
                alt="Material Detail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-green/20 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
          </div>

          {/* Bottom Row - Three Columns */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-4 rounded-2xl bg-brand-off-white p-8 border border-brand-neutral"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center mb-6">
              <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            </div>
            <h4 className="text-lg font-bold mb-3">Durability First</h4>
            <p className="text-brand-grey text-sm leading-relaxed font-light">
              Built to last with high-grade materials that withstand the rigors of daily professional use.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 rounded-2xl bg-brand-off-white p-8 border border-brand-neutral"
          >
            <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center mb-6">
              <div className="w-5 h-[1px] bg-brand-green" />
            </div>
            <h4 className="text-lg font-bold mb-3">Modern Lifestyle</h4>
            <p className="text-brand-grey text-sm leading-relaxed font-light">
              Seamlessly blending into contemporary office aesthetics while providing superior comfort.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4 rounded-2xl bg-brand-green p-8 text-white flex flex-col justify-center items-center text-center"
          >
            <h4 className="text-xl font-bold mb-4">Ready to elevate your workspace?</h4>
            <button className="px-6 py-3 bg-white text-brand-green rounded-full text-xs font-bold tracking-widest uppercase hover:bg-brand-off-white transition-colors">
              Get Started
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
