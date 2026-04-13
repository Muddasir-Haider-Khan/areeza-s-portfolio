import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';
import Magnetic from '../ui/Magnetic';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface border-t border-white/5 py-16 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto container-padding relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex gap-4 mb-8">
              {[
                { icon: FiGithub, link: "https://github.com/areeza-arshad" },
                { icon: FiLinkedin, link: "https://www.linkedin.com/in/areeza-arshad-54b2a5355" },
                { icon: FiMail, link: "https://mail.google.com/mail/?view=cm&fs=1&to=arshadareeza310@gmail.com" },
                { icon: FiInstagram, link: "https://instagram.com/code_withreez" }
              ].map((social, i) => (
                <Magnetic key={i} strength={0.3}>
                  <a 
                    href={social.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center glass-material text-text-muted hover:text-white hover:border-primary/40 rounded-xl transition-all duration-300"
                  >
                    <social.icon size={20} />
                  </a>
                </Magnetic>
              ))}
            </div>
            
            <p className="text-[10px] font-black tracking-[0.3em] text-white/20 uppercase mb-2">
              Architecture & Execution by Areeza Arshad
            </p>
            <p className="text-[9px] text-text-muted/40 tracking-widest uppercase font-bold">
              © {new Date().getFullYear()} Precision Design Systems.
            </p>
          </div>

          <Magnetic strength={0.2}>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-4 px-10 py-5 glass-material text-text-secondary hover:text-white rounded-2xl border border-white/5 hover:border-primary/40 transition-all font-black text-[10px] uppercase tracking-[0.3em] group shadow-2xl"
              aria-label="Scroll to top"
            >
              Recede to Top
              <FiArrowUp className="group-hover:-translate-y-1 transition-transform text-primary" />
            </motion.button>
          </Magnetic>

        </div>
      </div>
    </footer>
  );
};

export default Footer;