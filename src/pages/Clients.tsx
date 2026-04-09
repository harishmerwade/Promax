import { motion } from 'motion/react';

const projects = [
  {
    client: 'TechNova Solutions',
    location: 'Bangalore, India',
    desc: 'A complete ergonomic overhaul for a 500-seat tech hub, featuring the Zenith-Pro series.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    client: 'Global Finance Corp',
    location: 'Mumbai, India',
    desc: 'Executive floor fit-out with custom Aero-Luxe chairs in premium leather finish.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    client: 'Creative Minds Agency',
    location: 'Delhi, India',
    desc: 'Collaborative lounge spaces designed to foster creativity with the Velvet-Touch collection.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1000&auto=format&fit=crop'
  }
];

export default function Clients() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Trusted by Leaders
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            OUR <br />
            <span className="font-light italic text-brand-charcoal/60">PROJECTS.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            We take pride in partnering with some of the most innovative organizations to create inspiring workspaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
          {projects.map((p, i) => (
            <motion.div
              key={p.client}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-video rounded-[30px] overflow-hidden mb-8 velvet-shadow">
                <img 
                  src={p.image} 
                  alt={p.client} 
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-2 text-brand-green">{p.client}</h3>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">{p.location}</p>
              <p className="text-sm text-brand-grey leading-relaxed font-light">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="py-24 border-t border-brand-charcoal/5 text-center">
          <h4 className="text-[10px] uppercase font-bold tracking-[0.5em] text-brand-gold mb-12">Our Partners</h4>
          <div className="flex flex-wrap justify-center gap-16 opacity-30 grayscale text-brand-charcoal">
            {/* Placeholder for logos */}
            {['LOGO 1', 'LOGO 2', 'LOGO 3', 'LOGO 4', 'LOGO 5'].map(l => (
              <span key={l} className="text-2xl font-bold tracking-tighter">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
