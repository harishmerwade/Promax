import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import local assets
import redefiningImg from '@/src/Asset/img/Philosophy/Redefining the Executive Experience.png';
import uncompromisingImg from '@/src/Asset/img/Philosophy/Uncompromising Craftsmanship.png';
import engineeredImg from '@/src/Asset/img/Philosophy/Engineered for Perpetual Comfort.png';

export default function Features() {
  const fadeIn = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div 
          className="max-w-4xl mb-32 mx-auto text-center"
          {...fadeIn}
        >
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-brand-gold mb-6 block">
            Philosophy of Design
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-brand-green mb-6 leading-[1.2] tracking-tight">
            Promax: Ergonomic Mastery.
          </h2>
          <p className="text-sm md:text-base text-brand-charcoal/60 leading-relaxed max-w-xl mx-auto">
            Precision comfort.
          </p>
        </motion.div>

        {/* Content Blocks */}
        <div className="space-y-40">
          {/* Block 1: Left Image, Right Text */}
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
            <motion.div 
              className="w-full lg:w-3/5 aspect-[16/10] rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-charcoal/5"
              {...fadeIn}
            >
              <img 
                src={redefiningImg} 
                alt="Modern Workspace Lifestyle" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              className="w-full lg:w-2/5"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-brand-green mb-8 tracking-tight leading-tight">
                Redefining the <br /> Executive Experience
              </h3>
              <p className="text-lg text-brand-charcoal/60 mb-10 leading-relaxed">
                Our chairs are more than just furniture; they are precision instruments designed to enhance your focus. 
                By integrating adaptive support systems that respond to your every movement, we ensure that your 
                physical well-being remains uncompromised throughout the most demanding workdays.
              </p>
              <Link 
                to="/collections" 
                className="inline-flex items-center gap-3 text-brand-green font-bold uppercase text-[10px] tracking-[0.3em] group border-b border-brand-green/20 pb-2 hover:border-brand-green transition-all"
              >
                Learn More
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Block 2: Right Image, Left Text */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-32">
            <motion.div 
              className="w-full lg:w-3/5 aspect-[16/10] rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-charcoal/5"
              {...fadeIn}
            >
              <img 
                src={uncompromisingImg} 
                alt="Uncompromising Craftsmanship" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              className="w-full lg:w-2/5"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-brand-green mb-8 tracking-tight leading-tight">
                Uncompromising <br /> Craftsmanship
              </h3>
              <p className="text-lg text-brand-charcoal/60 leading-relaxed">
                From the selection of premium breathable meshes to the precision-engineered aluminum bases, 
                every component of a Promax chair undergoes rigorous testing. We marry traditional artisanal 
                attention to detail with state-of-the-art manufacturing to create products that stand the test of time.
              </p>
            </motion.div>
          </div>

          {/* Block 3: Left Image, Right Text */}
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
            <motion.div 
              className="w-full lg:w-3/5 aspect-[16/10] rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-charcoal/5"
              {...fadeIn}
            >
              <img 
                src={engineeredImg} 
                alt="Engineered for Perpetual Comfort" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              className="w-full lg:w-2/5"
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: 0.2 }}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-brand-green mb-8 tracking-tight leading-tight">
                Engineered for <br /> Perpetual Comfort
              </h3>
              <p className="text-lg text-brand-charcoal/60 leading-relaxed">
                Experience the science of sitting. Our multi-dimensional lumbar support and synchronized tilt 
                mechanisms provide a weightless sensation, reducing fatigue and promoting a healthier posture. 
                It's not just about sitting; it's about thriving in your environment.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
