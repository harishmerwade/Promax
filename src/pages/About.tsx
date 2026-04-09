import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Our Legacy
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            ABOUT <br />
            <span className="font-light italic text-brand-charcoal/60">PROMAX CHAIRS.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            Founded on the principles of ergonomic excellence and premium craftsmanship, PROMAX has been at the forefront of workspace innovation for over two decades. We believe that a chair is more than just a piece of furniture—it's a tool for productivity, a statement of style, and a partner in your professional journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[40px] overflow-hidden aspect-square bg-brand-neutral/30"
          >
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop" 
              alt="Office" 
              className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-bold tracking-tighter mb-6 text-brand-green">Our Mission</h2>
            <p className="text-lg text-brand-grey leading-relaxed mb-8 font-light">
              To redefine the way the world sits by blending advanced ergonomic technology with sophisticated modern design. We strive to create seating solutions that not only support the body but also inspire the mind.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Quality Assurance', desc: 'Rigorous testing standards to ensure every chair meets global benchmarks.' },
                { title: 'World Class Designs', desc: 'Collaborations with leading industrial designers to create timeless pieces.' },
                { title: 'Team Of Experts', desc: 'A dedicated team of ergonomic specialists and master craftsmen.' }
              ].map((item) => (
                <div key={item.title} className="border-l-2 border-brand-gold/20 pl-6">
                  <h4 className="font-bold mb-1 text-brand-green">{item.title}</h4>
                  <p className="text-sm text-brand-grey">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
