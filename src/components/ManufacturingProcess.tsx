import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ShieldCheck, Truck, Layers, Box, Sparkles, CheckCircle2 } from 'lucide-react';

const stages = [
  {
    id: 'assembly',
    title: 'Masterful Assembly',
    description: 'Precision-fused aluminum components and high-density polymers are assembled with surgical accuracy.',
    icon: Layers,
    color: 'text-blue-400'
  },
  {
    id: 'validation',
    title: 'Comfort Validation',
    description: 'Every chair undergoes 100,000+ cycle stress tests to ensure lifelong ergonomic integrity.',
    icon: ShieldCheck,
    color: 'text-amber-400'
  },
  {
    id: 'packing',
    title: 'Premium Packing',
    description: 'Multi-layered eco-friendly protection ensures your chair arrives in pristine condition.',
    icon: Box,
    color: 'text-emerald-400'
  },
  {
    id: 'dispatch',
    title: 'Global Dispatch',
    description: 'Our logistics network ensures rapid delivery to your workspace, anywhere in the world.',
    icon: Truck,
    color: 'text-brand-cream'
  }
];

const Chair = ({ stage, isPacking = false }: { stage: number; isPacking?: boolean }) => {
  const isAssembly = stage === 0;
  const isValidation = stage === 1;
  
  return (
    <div className={`relative flex flex-col items-center justify-end ${isPacking ? 'scale-75 opacity-40' : 'scale-100'}`}>
      {/* Backrest */}
      <motion.div 
        initial={isAssembly ? { y: -100, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-48 h-64 bg-[#1a1a1a] rounded-t-[35px] rounded-b-[5px] border border-white/5 shadow-2xl relative mb-[-10px] z-10 overflow-hidden"
      >
        {/* Logo on Headrest */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-10">
          <span className="text-[6px] font-bold tracking-[0.3em] text-white">PROMAX</span>
        </div>

        {/* Horizontal Panels */}
        <div className="absolute top-[25%] left-0 w-full h-[1px] bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.03)]" />
        <div className="absolute top-[50%] left-0 w-full h-[1px] bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.03)]" />
        <div className="absolute top-[75%] left-0 w-full h-[1px] bg-black/60 shadow-[0_1px_0_rgba(255,255,255,0.03)]" />

        {/* Stress Testing Badge - Matching User Image */}
        {isValidation && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <div className="bg-black/60 backdrop-blur-md border border-amber-400/30 px-3 py-1 rounded-full flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-[8px] font-bold text-amber-400 uppercase tracking-widest whitespace-nowrap">STRESS TESTING...</span>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Arms */}
      <div className="absolute top-40 w-72 flex justify-between z-20">
        <motion.div 
          initial={isAssembly ? { x: -50, opacity: 0 } : false}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6, ease: "backOut" }}
          className="relative"
        >
          <div className="absolute top-3 left-3 w-10 h-14 border-l-[3px] border-b-[3px] border-[#777] rounded-bl-xl" />
          <div className="w-12 h-5 bg-[#111] rounded-full border border-white/5 shadow-lg relative z-10" />
        </motion.div>
        <motion.div 
          initial={isAssembly ? { x: 50, opacity: 0 } : false}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.6, ease: "backOut" }}
          className="relative"
        >
          <div className="absolute top-3 right-3 w-10 h-14 border-r-[3px] border-b-[3px] border-[#777] rounded-br-xl" />
          <div className="w-12 h-5 bg-[#111] rounded-full border border-white/5 shadow-lg relative z-10" />
        </motion.div>
      </div>

      {/* Seat */}
      <motion.div 
        initial={isAssembly ? { scale: 0.8, opacity: 0 } : false}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-56 h-12 bg-[#111] rounded-b-[25px] rounded-t-[8px] border border-white/10 shadow-2xl relative z-20" 
      />

      {/* Cylinder */}
      <motion.div 
        initial={isAssembly ? { y: 20, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="w-5 h-10 bg-gradient-to-r from-[#333] via-[#777] to-[#333] border-x border-white/5 relative z-10" 
      />

      {/* 5-Star Base & Wheels - Professional SVG implementation with perspective */}
      <motion.div 
        initial={isAssembly ? { y: 20, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative w-64 h-24 flex flex-col items-center z-0 mt-[-4px]"
      >
        {/* Central Hub Cap */}
        <div className="w-6 h-3 bg-[#0a0a0a] rounded-t-full relative z-20 shadow-lg" />
        
        <div className="relative w-full h-16 mt-[-2px]">
          {/* SVG for the arched legs */}
          <svg width="256" height="60" viewBox="0 0 256 60" className="absolute inset-0 drop-shadow-2xl">
            {/* Rear Legs (Perspective - thinner and more opaque) */}
            <path d="M128 5 Q100 5, 82 32" stroke="#0a0a0a" strokeWidth="5" fill="none" opacity="0.4" strokeLinecap="round" />
            <path d="M128 5 Q156 5, 174 32" stroke="#0a0a0a" strokeWidth="5" fill="none" opacity="0.4" strokeLinecap="round" />
            
            {/* Side Legs (Arched) */}
            <path d="M128 5 Q60 5, 24 48" stroke="#0a0a0a" strokeWidth="8" fill="none" strokeLinecap="round" />
            <path d="M128 5 Q196 5, 232 48" stroke="#0a0a0a" strokeWidth="8" fill="none" strokeLinecap="round" />
            
            {/* Center Front Leg */}
            <path d="M128 5 L128 52" stroke="#0a0a0a" strokeWidth="8" fill="none" strokeLinecap="round" />
          </svg>

          {/* Hooded Casters positioned at the end of legs */}
          {/* Left Wheel */}
          <div className="absolute left-[12px] top-[40px]">
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 bg-[#0a0a0a] rounded-t-full relative z-10" />
              <div className="flex gap-[1px] mt-[-2px]">
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
              </div>
            </div>
          </div>
          {/* Right Wheel */}
          <div className="absolute right-[12px] top-[40px]">
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 bg-[#0a0a0a] rounded-t-full relative z-10" />
              <div className="flex gap-[1px] mt-[-2px]">
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
              </div>
            </div>
          </div>
          {/* Center Wheel */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[46px]">
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 bg-[#0a0a0a] rounded-t-full relative z-10" />
              <div className="flex gap-[1px] mt-[-2px]">
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
                <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
              </div>
            </div>
          </div>
          {/* Rear Left Wheel (Perspective) */}
          <div className="absolute left-[74px] top-[26px] opacity-40 scale-75">
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 bg-[#0a0a0a] rounded-t-full relative z-10" />
              <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
            </div>
          </div>
          {/* Rear Right Wheel (Perspective) */}
          <div className="absolute right-[74px] top-[26px] opacity-40 scale-75">
            <div className="flex flex-col items-center">
              <div className="w-7 h-4 bg-[#0a0a0a] rounded-t-full relative z-10" />
              <div className="w-3.5 h-3.5 bg-[#050505] rounded-full border border-white/5 shadow-inner" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function ManufacturingProcess() {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % stages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-40 bg-brand-white text-brand-charcoal overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 border border-brand-charcoal rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] border border-brand-charcoal rounded-full" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 text-brand-gold mb-6"
          >
            <Sparkles size={16} />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.5em]">
              The Craftsmanship Cycle
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-none text-brand-green">
            ENGINEERING <br />
            <span className="font-light italic text-brand-charcoal/60">IN MOTION.</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Animation Stage (8 columns) */}
          <div className="lg:col-span-8 relative aspect-square md:aspect-video rounded-[40px] md:rounded-[60px] bg-brand-neutral/30 border border-brand-charcoal/5 backdrop-blur-xl overflow-hidden flex items-center justify-center p-8 md:p-12">
            
            {/* Blueprint Grid Lines */}
            <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-[0.05] pointer-events-none">
              {[...Array(144)].map((_, i) => (
                <div key={i} className="border-[0.5px] border-brand-charcoal" />
              ))}
            </div>

            {/* Main Animation Stage */}
            <div className="relative w-full h-full flex items-center justify-center">
              
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                
                <AnimatePresence mode="wait">
                  {currentStage === 0 && (
                    <motion.div 
                      key="assembly"
                      className="absolute inset-0 flex items-center justify-center"
                      exit={{ opacity: 0, scale: 0.95 }}
                    >
                      <Chair stage={0} />
                    </motion.div>
                  )}

                  {currentStage === 1 && (
                    <motion.div 
                      key="validation"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                      <motion.div
                        animate={{ 
                          y: [0, 10, 0, 8, 0],
                          scaleY: [1, 0.98, 1, 0.99, 1]
                        }}
                        transition={{ 
                          repeat: Infinity, 
                          duration: 2,
                          ease: "easeInOut"
                        }}
                      >
                        <Chair stage={1} />
                      </motion.div>

                      {/* Pressure Indicator */}
                      <motion.div 
                        animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.2, 0.8] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-t-4 border-brand-gold/20 rounded-full blur-xl"
                      />
                      <div className="absolute top-10 flex items-center gap-2 bg-brand-gold/10 backdrop-blur-md px-4 py-2 rounded-full border border-brand-gold/20">
                        <div className="w-2 h-2 bg-brand-gold rounded-full animate-pulse" />
                        <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">Stress Testing...</span>
                      </div>
                    </motion.div>
                  )}

                  {currentStage === 2 && (
                    <motion.div 
                      key="packing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center"
                    >
                      <Chair stage={2} isPacking={true} />
                      
                      {/* Realistic Box Animation */}
                      <motion.div 
                        initial={{ y: 400, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute w-72 h-84 bg-[#D2B48C] border-x-4 border-b-4 border-[#C19A6B] rounded-b-3xl shadow-2xl flex flex-col items-center justify-start pt-12"
                      >
                        {/* Box Flaps (Top) */}
                        <motion.div 
                          initial={{ rotateX: -90 }}
                          animate={{ rotateX: 0 }}
                          transition={{ delay: 0.8, duration: 0.6, ease: "circOut" }}
                          className="absolute top-0 left-0 w-full h-16 bg-[#C19A6B] origin-top border-b border-black/10"
                        />
                        
                        <div className="relative z-10 flex flex-col items-center opacity-40">
                          <div className="flex items-center gap-1 mb-4">
                            <span className="text-[10px] font-bold tracking-tighter text-brand-charcoal">PROMAX</span>
                            <div className="w-1 h-1 bg-brand-gold rounded-full" />
                          </div>
                          <Box size={24} className="text-brand-charcoal/20 mb-2" />
                          <span className="text-[6px] font-bold text-brand-charcoal/40 uppercase tracking-[0.4em]">PREMIUM CHAIRS</span>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}

                  {currentStage === 3 && (
                    <motion.div 
                      key="dispatch"
                      initial={{ x: -1000 }}
                      animate={{ x: [-1000, 0, 0, 1200] }}
                      transition={{ 
                        times: [0, 0.3, 0.7, 1],
                        duration: 5,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      {/* Realistic 2D Truck - Fixed Direction (Driving Forward) */}
                      <div className="relative w-[500px] h-64 flex items-end">
                        {/* Cargo Area (Left) */}
                        <div className="w-[360px] h-56 bg-brand-green border-2 border-brand-white/10 rounded-l-xl relative z-10 flex items-center justify-center overflow-hidden">
                          <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                            <div className="flex items-center gap-2">
                              <h4 className="text-6xl font-bold tracking-tighter italic text-brand-white">PROMAX</h4>
                              <div className="w-4 h-4 bg-brand-gold rounded-full mt-4" />
                            </div>
                          </div>
                          <div className="relative z-20 flex flex-col items-center">
                            <Truck size={64} className="text-brand-white/20 mb-2" />
                            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-brand-white/40">Global Logistics</span>
                          </div>
                        </div>
                        
                        {/* Cabin (Right - Facing Forward) */}
                        <div className="w-40 h-48 bg-brand-off-white rounded-tr-[40px] rounded-br-xl border-l-4 border-brand-green/20 relative z-20">
                          <div className="absolute top-8 left-4 w-20 h-20 bg-brand-green/10 rounded-xl border border-brand-green/20" />
                          <div className="absolute bottom-12 right-4 w-8 h-2 bg-brand-green/20 rounded-full" />
                        </div>

                        {/* Wheels - Properly Arranged for a Truck */}
                        <div className="absolute bottom-[-24px] w-full px-12 flex justify-between z-30">
                          {/* Rear Wheels (under cargo area) */}
                          <div className="flex gap-4">
                            {[...Array(2)].map((_, i) => (
                              <motion.div key={i} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }} className="w-20 h-20 bg-[#111] rounded-full border-[6px] border-[#222] flex items-center justify-center relative overflow-hidden shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                                <div className="w-10 h-10 bg-[#1a1a1a] rounded-full border border-brand-white/10 flex items-center justify-center z-10 shadow-inner">
                                  <div className="w-3 h-3 bg-brand-white/20 rounded-full" />
                                </div>
                                {/* Hub Bolts */}
                                {[...Array(8)].map((_, j) => (
                                  <div key={j} className="absolute w-1.5 h-1.5 bg-brand-white/10 rounded-full" style={{ transform: `rotate(${j * 45}deg) translateY(-14px)` }} />
                                ))}
                              </motion.div>
                            ))}
                          </div>
                          
                          {/* Front Wheel (under cabin) */}
                          <div className="mr-4">
                            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.5, ease: "linear" }} className="w-20 h-20 bg-[#111] rounded-full border-[6px] border-[#222] flex items-center justify-center relative overflow-hidden shadow-2xl">
                              <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent" />
                              <div className="w-10 h-10 bg-[#1a1a1a] rounded-full border border-brand-white/10 flex items-center justify-center z-10 shadow-inner">
                                <div className="w-3 h-3 bg-brand-white/20 rounded-full" />
                              </div>
                              {[...Array(8)].map((_, j) => (
                                <div key={j} className="absolute w-1.5 h-1.5 bg-brand-white/10 rounded-full" style={{ transform: `rotate(${j * 45}deg) translateY(-14px)` }} />
                              ))}
                            </motion.div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Text Content (4 columns) */}
          <div className="lg:col-span-4 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={stages[currentStage].id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5 }}
                className="p-8 md:p-10 rounded-[40px] bg-brand-neutral/20 border border-brand-charcoal/5 backdrop-blur-md"
              >
                <div className={`w-16 h-16 rounded-2xl bg-brand-white flex items-center justify-center mb-8 ${stages[currentStage].color}`}>
                  {(() => {
                    const Icon = stages[currentStage].icon;
                    return <Icon size={32} />;
                  })()}
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">Stage 0{currentStage + 1}</span>
                  <div className="h-[1px] w-12 bg-brand-charcoal/10" />
                </div>
                <h3 className="text-3xl font-bold tracking-tight mb-6 text-brand-green">{stages[currentStage].title}</h3>
                <p className="text-brand-grey font-light leading-relaxed text-lg">
                  {stages[currentStage].description}
                </p>
                
                <div className="mt-10 flex items-center gap-2 text-brand-charcoal/40">
                  <CheckCircle2 size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Quality Guaranteed</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress Indicators */}
            <div className="flex gap-4 px-4">
              {stages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentStage(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentStage ? 'w-12 bg-brand-gold' : 'w-4 bg-brand-charcoal/10 hover:bg-brand-charcoal/20'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Comfort Callout */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 md:mt-32 p-12 md:p-20 rounded-[60px] bg-brand-neutral/10 border border-brand-charcoal/5 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 italic text-brand-green">
              "Crafted for the <br />
              <span className="text-brand-gold">Elite Workspace."</span>
            </h3>
            <p className="text-lg md:text-xl text-brand-grey font-light leading-relaxed">
              Our automated manufacturing cycle ensures that every PROMAX chair meets the highest standards of ergonomic integrity. 
              From the surgical precision of assembly to the final global dispatch, we redefine what it means to sit in excellence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
