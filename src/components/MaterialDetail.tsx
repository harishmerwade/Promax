import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function MaterialDetail() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section id="craftsmanship" ref={containerRef} className="py-24 md:py-32 bg-brand-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-7">
            <motion.div
              style={{ scale, opacity }}
              className="relative rounded-[30px] md:rounded-[40px] overflow-hidden aspect-video velvet-shadow"
            >
              <img 
                src="https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1000&auto=format&fit=crop" 
                alt="Fabric Detail" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay" />
            </motion.div>
          </div>
          
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
                The Finish
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[0.95] mb-8 text-brand-green">
                SILICON <br />
                <span className="font-light italic text-brand-charcoal/60">MATTE FINISH.</span>
              </h2>
              <p className="text-base md:text-lg text-brand-grey leading-relaxed mb-10 font-light">
                Our signature velvet-touch silicon finish provides a soft, premium surface that is both durable and incredibly pleasant to the touch. It's the intersection of luxury and longevity.
              </p>
              
              <div className="space-y-6 md:space-y-8">
                {[
                  { label: 'Texture', value: 'Ultra-Soft Matte' },
                  { label: 'Durability', value: 'High-Performance Silicon' },
                  { label: 'Maintenance', value: 'Easy-Clean Surface' }
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-end border-b border-brand-charcoal/10 pb-4">
                    <span className="text-[8px] md:text-[10px] uppercase font-bold tracking-widest text-brand-gold">{item.label}</span>
                    <span className="text-xs md:text-sm font-semibold text-brand-green">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
