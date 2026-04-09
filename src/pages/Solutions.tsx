import { motion } from 'motion/react';

const solutions = [
  {
    title: 'Corporate Offices',
    desc: 'High-performance seating for modern corporate environments, designed to enhance productivity and reflect brand authority.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Home Workspaces',
    desc: 'Elegant, compact, and highly ergonomic solutions for the modern remote professional.',
    image: 'https://images.unsplash.com/photo-1486946255434-2466348c216a?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Collaborative Hubs',
    desc: 'Soft seating and lounge solutions that foster creativity and spontaneous interaction.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop'
  },
  {
    title: 'Educational Spaces',
    desc: 'Durable and functional seating designed for learning, featuring integrated writing solutions.',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Solutions() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Tailored Environments
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            SOLUTIONS <br />
            <span className="font-light italic text-brand-charcoal/60">& SPACES.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            We don't just provide chairs; we design seating ecosystems that transform how people experience their workspace.
          </p>
        </motion.div>

        <div className="space-y-32 mb-32">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={`lg:col-span-7 ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-[40px] overflow-hidden aspect-video velvet-shadow">
                  <img 
                    src={s.image} 
                    alt={s.title} 
                    className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className={`lg:col-span-5 ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <h2 className="text-4xl font-bold tracking-tighter mb-6 text-brand-green">{s.title}</h2>
                <p className="text-lg text-brand-grey leading-relaxed mb-8 font-light">
                  {s.desc}
                </p>
                <div className="w-12 h-[1px] bg-brand-gold/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
