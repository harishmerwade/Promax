import { motion } from 'motion/react';
import { Ruler, Settings, Wrench, Headphones } from 'lucide-react';

const services = [
  {
    icon: Ruler,
    title: 'Ergonomic Consultation',
    desc: 'Our experts analyze your workspace and provide tailored recommendations to optimize posture and productivity.'
  },
  {
    icon: Settings,
    title: 'Customization',
    desc: 'Choose from a wide range of premium fabrics, finishes, and technical configurations to match your brand identity.'
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    desc: 'Comprehensive after-sales service, including regular maintenance checks and prompt technical support.'
  },
  {
    icon: Headphones,
    title: 'Project Planning',
    desc: 'End-to-end support for large-scale office setups, from initial layout design to final installation.'
  }
];

export default function Services() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Beyond the Product
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            OUR <br />
            <span className="font-light italic text-brand-charcoal/60">SERVICES.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            We provide comprehensive support throughout the lifecycle of your seating solutions, ensuring long-term value and performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 rounded-[40px] bg-brand-neutral/20 border border-brand-charcoal/5 group hover:bg-brand-green hover:text-brand-white transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-white flex items-center justify-center mb-8 group-hover:bg-white/10 transition-colors">
                <s.icon size={32} strokeWidth={1.5} className="text-brand-green group-hover:text-brand-white" />
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-4 text-brand-green group-hover:text-brand-white">{s.title}</h3>
              <p className="text-lg text-brand-grey leading-relaxed font-light group-hover:text-brand-white/70">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
