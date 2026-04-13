import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import Magnetic from '../ui/Magnetic';

const Hero = () => {
  const { scrollYProgress } = useScroll();
  
  // Apple-level physics-based springs
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  const yBase = useTransform(scrollYProgress, [0, 0.4], [0, 200]);
  const y = useSpring(yBase, springConfig);
  
  const scaleBase = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);
  const scale = useSpring(scaleBase, springConfig);
  
  const opacityBase = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const opacity = useSpring(opacityBase, springConfig);
  
  const blurBase = useTransform(scrollYProgress, [0, 0.2], [0, 20]);
  const blur = useTransform(blurBase, (v) => `blur(${v}px)`);

  return (
    <section id="home" className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-surface perspective-1000">
      {/* Immersive Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] rounded-full bg-primary/20 blur-[140px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -10, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-1/4 -left-1/4 w-[90vw] h-[90vw] rounded-full bg-accent/20 blur-[160px]"
        />
      </div>

      <motion.div 
        style={{ y, opacity, scale, filter: blur }}
        className="relative z-10 w-full max-w-7xl mx-auto container-padding flex flex-col items-center text-center -mt-20"
      >
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-accent font-bold tracking-[0.4em] uppercase text-xs mb-8 opacity-70">
              Portfolio 2026
            </span>
            <h1 className="text-hero text-white mb-8 leading-[0.95] tracking-tighter">
              Crafting Digital <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 drop-shadow-2xl">Masterpieces.</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <p className="text-subheading text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              I'm Areeza, a senior frontend architect specializing in building <br className="hidden sm:block"/> 
              <span className="text-white font-medium">uncompromising digital experiences</span> through physics-based motion and depth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Magnetic strength={0.3}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="w-full sm:w-auto px-10 py-5 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/90 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] flex items-center justify-center gap-3 group"
              >
                View My Work
                <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </motion.a>
            </Magnetic>
            
            <Magnetic strength={0.3}>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="w-full sm:w-auto px-10 py-5 glass-material text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center"
              >
                Let's Chat
              </motion.a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30"
      >
        <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;