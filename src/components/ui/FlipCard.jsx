import React, { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiArrowRight } from 'react-icons/fi';
import Magnetic from "./Magnetic";

export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);
  const controls = useAnimation();

  const toggleFlip = () => setFlipped((s) => !s);

  useEffect(() => {
    controls.start({
      y: [0, -10, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    });
  }, [controls]);

  const cardVariants = {
    front: { rotateY: 0 },
    back: { rotateY: 180 },
  };

  return (
    <div className="flex items-center justify-center relative" style={{ perspective: 1200 }}>
      {/* Background ambient glow behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/20 blur-[100px] rounded-full -z-10 pointer-events-none" />

      <motion.div 
        animate={controls}
        className="relative rounded-[3rem]"
      >
        <motion.div 
          className="relative rounded-[3rem] h-[400px] w-[280px] sm:w-[320px] md:w-[350px] md:h-[450px] lg:w-[380px] lg:h-[480px] cursor-pointer"
          style={{ 
            WebkitTransformStyle: "preserve-3d", 
            transformStyle: "preserve-3d",
          }}
          onClick={toggleFlip}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") toggleFlip();
          }}
          tabIndex={0}
          role="button"
          aria-pressed={flipped}
          initial={false}
          animate={flipped ? "back" : "front"}
          variants={cardVariants}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* FRONT SIDE */}
          <div 
            className="absolute inset-0 rounded-[3rem] glass-material border-white/5 flex flex-col items-center justify-center overflow-hidden"
            style={{ 
              WebkitBackfaceVisibility: "hidden", 
              backfaceVisibility: "hidden", 
              transform: "rotateY(0deg)",
            }}
          >
            <div className="absolute inset-0 overflow-hidden opacity-30">
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent mix-blend-screen blur-[50px] animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-primary mix-blend-screen blur-[50px] animate-pulse" style={{ animationDelay: "1s" }} />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-8">
              <div className="w-32 h-32 md:w-36 md:h-36 rounded-[2.5rem] bg-white/5 border border-white/10 shadow-2xl backdrop-blur-3xl flex items-center justify-center group transition-all duration-700">
                <FiMail className="text-white text-6xl md:text-7xl group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <p className="text-text-muted text-[10px] font-black tracking-[0.4em] uppercase opacity-50">Interactive Artifact</p>
                <p className="text-white text-lg font-black tracking-widest flex items-center gap-3 uppercase">
                  Transmit <FiArrowRight className="animate-pulse text-primary" />
                </p>
              </div>
            </div>
          </div>

          {/* BACK SIDE */}
          <div 
            className="absolute inset-0 rounded-[3rem] glass-material-elevated border-primary/20 flex flex-col items-center justify-between py-12 px-8 overflow-hidden"
            style={{ 
              WebkitBackfaceVisibility: "hidden", 
              backfaceVisibility: "hidden", 
              transform: "rotateY(180deg)",
            }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center justify-center gap-6 text-center w-full">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
                <span className="text-white text-2xl font-black tracking-tighter">AA</span>
              </div>
              
              <div className="flex flex-col items-center gap-1">
                <h3 className="text-4xl md:text-5xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                  Areeza<br />Arshad
                </h3>
                <p className="text-primary font-black tracking-[0.3em] uppercase text-[9px] mt-2 opacity-80">
                  Frontend Architect
                </p>
              </div>

              <div className="w-full mt-4">
                <Magnetic strength={0.15}>
                    <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=arshadareeza310@gmail.com" 
                    target='_blank'
                    className="w-full flex items-center justify-center gap-3 py-5 glass-material border-white/5 rounded-2xl hover:border-primary/40 text-text-muted hover:text-white text-[10px] font-black tracking-[0.3em] uppercase transition-all shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                    >
                    <FiMail className="text-primary" size={14} />
                    Email Me
                    </a>
                </Magnetic>
              </div>

              <div className="flex gap-8 mt-2">
                {[
                    { icon: FiGithub, link: "https://github.com/areeza-arshad" },
                    { icon: FiLinkedin, link: "https://www.linkedin.com/in/areeza-arshad-54b2a5355" }
                ].map((social, i) => (
                    <Magnetic key={i} strength={0.3}>
                        <a
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 flex items-center justify-center glass-material border-white/5 rounded-full hover:text-primary transition-all shadow-2xl group/social"
                        onClick={(e) => e.stopPropagation()}
                        >
                        <social.icon size={20} className="group-hover/social:scale-110 transition-transform" />
                        </a>
                    </Magnetic>
                ))}
              </div>
            </div>

            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                setFlipped(false);
              }} 
              className="relative z-10 text-white/30 hover:text-white text-[9px] font-black tracking-[0.4em] uppercase flex items-center gap-2 group transition-colors mt-4"
            >
              <span className="group-hover:-translate-x-1 transition-transform text-primary font-black">←</span> Recede
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}