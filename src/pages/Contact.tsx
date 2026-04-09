import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 bg-brand-white min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Get in Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 text-brand-green">
            CONTACT <br />
            <span className="font-light italic text-brand-charcoal/60">& REACH US.</span>
          </h1>
          <p className="text-xl text-brand-grey leading-relaxed font-light">
            Our team is here to help you find the perfect seating solution for your workspace.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start mb-32">
          <div className="lg:col-span-5">
            <div className="space-y-12">
              {[
                { icon: MapPin, title: 'Our Showroom', desc: 'Plot No. 123, Industrial Area Phase II, Bangalore, India' },
                { icon: Phone, title: 'Call Us', desc: '+91 80 1234 5678' },
                { icon: Mail, title: 'Email Us', desc: 'info@promaxchairs.com' },
                { icon: Clock, title: 'Business Hours', desc: 'Mon - Sat: 10:00 AM - 7:00 PM' }
              ].map((item) => (
                <div key={item.title} className="flex gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-neutral/30 flex items-center justify-center shrink-0">
                    <item.icon size={24} strokeWidth={1.5} className="text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1 tracking-tight text-brand-green">{item.title}</h4>
                    <p className="text-sm text-brand-grey leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="p-12 rounded-[40px] bg-brand-neutral/20 border border-brand-charcoal/5 velvet-shadow"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">Full Name</label>
                  <input type="text" className="w-full bg-brand-white/50 border-b border-brand-charcoal/10 py-3 px-0 focus:border-brand-gold outline-none transition-colors text-brand-green" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">Email Address</label>
                  <input type="email" className="w-full bg-brand-white/50 border-b border-brand-charcoal/10 py-3 px-0 focus:border-brand-gold outline-none transition-colors text-brand-green" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2 mb-8">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">Subject</label>
                <input type="text" className="w-full bg-brand-white/50 border-b border-brand-charcoal/10 py-3 px-0 focus:border-brand-gold outline-none transition-colors text-brand-green" placeholder="Inquiry about Executive Chairs" />
              </div>
              <div className="space-y-2 mb-12">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">Message</label>
                <textarea rows={4} className="w-full bg-brand-white/50 border-b border-brand-charcoal/10 py-3 px-0 focus:border-brand-gold outline-none transition-colors text-brand-green" placeholder="Tell us about your requirements..." />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-brand-green text-brand-white px-8 py-4 rounded-full font-semibold text-sm uppercase tracking-widest flex items-center justify-center gap-3 velvet-shadow hover:bg-brand-gold transition-all"
              >
                Send Message <ArrowRight size={18} />
              </motion.button>
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}
