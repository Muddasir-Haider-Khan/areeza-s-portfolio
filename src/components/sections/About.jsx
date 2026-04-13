import React from 'react';
import { motion } from 'framer-motion';
import { FiTerminal, FiGithub, FiCheckCircle } from 'react-icons/fi';
import SectionHeading from '../ui/SectionHeading';
import Magnetic from '../ui/Magnetic';
import MyProfile from "../../assets/myProfile.png"; 

const About = () => {
  return (
    <section id="about" className="section-padding bg-surface relative overflow-hidden">
      {/* Huge background typography for creativity */}
      <h2 className="absolute top-20 left-0 w-full text-[15vw] font-black text-white/5 whitespace-nowrap select-none pointer-events-none z-0 overflow-hidden flex" aria-hidden="true">
        <motion.span
           animate={{ x: [0, -1000] }}
           transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        >
          FRONTEND DEVELOPER • CREATIVE CODER • MAGIC MAKER • 
        </motion.span>
      </h2>

      <div className="max-w-7xl mx-auto container-padding relative z-10 pt-20">
        <SectionHeading
          title="Behind the Code"
          subtitle="Pixel-perfection meets highly optimized data structures."
        />

        <div className="grid lg:grid-cols-2 gap-20 items-center mt-12">
          {/* Left Column - Image/Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Morphing Blob Mask for Image */}
            <motion.div 
               animate={{ 
                 borderRadius: [
                   "60% 40% 30% 70% / 60% 30% 70% 40%",
                   "30% 70% 70% 30% / 30% 30% 70% 70%",
                   "60% 40% 30% 70% / 60% 30% 70% 40%"
                 ] 
               }}
               transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
               className="relative z-10 overflow-hidden shadow-[0_0_80px_rgba(217,70,239,0.3)] border border-primary/30 bg-surface text-center mx-auto w-[90%] max-w-sm aspect-[4/5] flex items-center justify-center p-2"
            >
              <div className="w-full h-full rounded-[inherit] overflow-hidden bg-gradient-to-br from-primary/80 via-accent/60 to-transparent relative">
                <img 
                  src={MyProfile} 
                  alt="Areeza Arshad" 
                  className="w-full h-full object-cover mix-blend-screen opacity-90 transition-transform duration-1000 hover:scale-110" 
                />
              </div>
            </motion.div>
            
            {/* Decorative Orbs */}
            <div className="absolute top-1/4 -right-12 w-48 h-48 bg-accent/40 rounded-full -z-10 blur-[80px] animate-pulse" />
            <div className="absolute bottom-0 -left-12 w-56 h-56 bg-primary/40 rounded-full -z-10 blur-[90px] animate-pulse" style={{animationDelay: '1s'}} />
            
            {/* Available to Hire Badge */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              className="absolute top-4 left-0 lg:-left-12 bg-surface/80 backdrop-blur-md border border-border-strong px-5 py-3 rounded-full flex items-center gap-3 shadow-glow z-20"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-success shadow-[0_0_10px_#10b981]"></span>
              </span>
              <span className="text-sm font-semibold text-text-primary tracking-wide">Available for Work</span>
            </motion.div>

            {/* Stats Card */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              className="absolute -bottom-10 right-0 lg:-right-8 bg-surface-elevated/90 backdrop-blur-xl rounded-3xl shadow-glow p-6 z-20 border border-primary/40 group hover:border-primary transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div className="p-4 bg-primary/20 rounded-2xl group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                  <FiTerminal className="text-primary group-hover:text-white" size={28} />
                </div>
                <div>
                  <p className="text-3xl font-black text-white mb-1 drop-shadow-sm">100+</p>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-[0.2em]">Bugs Squashed</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Editorial Text Layout */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="space-y-10 relative"
          >
            {/* Subtle background glow for text area */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

            <div>
              <h3 className="text-display text-text-primary mb-8 leading-[1.15]">
                I'm <span className="font-extrabold text-white">Areeza Arshad,</span> <br />
                <span className="heading-gradient font-black relative inline-block group cursor-default">
                  Frontend Architect
                  {/* Underline drawn on hover */}
                  <span className="absolute -bottom-2 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-500 ease-out rounded-full"></span>
                </span> 
              </h3>
              
              <div className="space-y-6 text-lg text-text-secondary leading-relaxed relative pl-6">
                {/* Visual timeline/border connecting paragraphs */}
                <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent opacity-50" />
                
                <p className="relative">
                  <span className="absolute -left-[1.65rem] top-2.5 w-2 h-2 bg-primary rounded-full ring-4 ring-surface" />
                  I started my journey with a fiery curiosity for how digital artifacts are built. 
                  Since then, I've evolved into architecting comprehensive, 
                  real-world applications that drive business impact through precision.
                </p>
                
                <p className="relative">
                  <span className="absolute -left-[1.65rem] top-2.5 w-2 h-2 bg-accent rounded-full ring-4 ring-surface" />
                  Recently, I engineered a <span className="text-white font-bold drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">full-stack e-commerce engine</span>, forging my obsession for clean architecture, 
                  empathetic communication, and uncompromising delivery.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Magnetic strength={0.2}>
                <motion.a
                  href="https://github.com/areeza-arshad"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-bold text-base shadow-glow transition-all duration-300"
                >
                  <FiGithub size={22} />
                  View My Code
                </motion.a>
              </Magnetic>
              
              <Magnetic strength={0.4}>
                <motion.a
                  href="#skills"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 glass-material text-text-primary border border-white/10 hover:border-white/20 rounded-2xl font-bold text-base transition-all duration-300"
                >
                  <FiCheckCircle size={22} className="text-primary" />
                  See My Stack
                </motion.a>
              </Magnetic>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;