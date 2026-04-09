import { motion, useAnimation } from 'motion/react';
import { useState, useEffect, useCallback } from 'react';

// Import local assets
import promax1 from '@/src/Asset/img/Hero/Promax 1.png';
import promax2 from '@/src/Asset/img/Hero/Promax 2.png';
import promax3 from '@/src/Asset/img/Hero/Promax 3.png';
import promax4 from '@/src/Asset/img/Hero/Promax 4.png';

const images = [promax1, promax2, promax3, promax4];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [isAnimating]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const handleIndicatorClick = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setCurrentIndex(index);
  };

  return (
    <section className="relative h-[calc(100vh-80px)] w-full overflow-hidden bg-white mt-[80px]">
      {/* Main Slider Container */}
      <motion.div
        className="flex h-full"
        animate={{ x: `-${currentIndex * 100}vw` }}
        transition={{
          x: { type: "spring", stiffness: 120, damping: 25, mass: 1 },
        }}
        onAnimationStart={() => setIsAnimating(true)}
        onAnimationComplete={() => setIsAnimating(false)}
      >
        {images.map((img, index) => (
          <div key={index} className="relative h-full w-screen flex-shrink-0 overflow-hidden bg-white">
            <motion.img
              src={img}
              alt={`Promax Luxury Seating ${index + 1}`}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              initial={{ scale: 1 }}
              animate={{ scale: currentIndex === index ? 1 : 1.05 }}
              transition={{ duration: 8, ease: "easeOut" }}
            />
          </div>
        ))}
      </motion.div>

    </section>
  );
}
