import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail, FiInstagram } from 'react-icons/fi';
import Magnetic from '../ui/Magnetic';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionId) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const menuItems = ['home', 'about', 'projects', 'contact'];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50 pt-4 md:pt-6 transition-all duration-500 pointer-events-none"
      >
        <div className="flex justify-end md:justify-center items-center px-4 sm:px-6 w-full max-w-7xl mx-auto relative pointer-events-auto">
          
          {/* Desktop Links - Floating Apple Glass Pill */}
          <div className={`hidden md:flex gap-4 items-center rounded-full px-6 py-2.5 transition-all duration-700 ${
            isScrolled 
              ? 'glass-material-elevated opacity-100' 
              : 'glass-material opacity-90'
          }`}>
            {menuItems.map((item) => (
              <Magnetic key={item} strength={0.4}>
                <button
                  onClick={() => handleNavigation(item)}
                  className="relative group px-4 py-1.5 text-[10px] font-black text-text-muted hover:text-white transition-all uppercase tracking-[0.2em]"
                >
                  {item}
                  <span className="absolute -bottom-1 left-4 right-4 h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center blur-[1px]"></span>
                  <span className="absolute -bottom-1 left-4 right-4 h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></span>
                </button>
              </Magnetic>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className={`md:hidden flex items-center justify-center w-12 h-12 z-50 text-white transition-all duration-500 rounded-full ${
              isScrolled
                ? 'glass-material-elevated border-white/10'
                : 'glass-material border-white/5'
            }`}
            aria-label="Open menu"
          >
            <FiMenu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* Slide Down Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 w-full h-screen bg-surface z-[100] flex flex-col justify-between"
          >
            <div className="px-6 md:px-10 py-6 max-w-7xl mx-auto w-full">
              <div className="flex justify-between items-center">
                <div />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 text-primary hover:text-white transition-all glass-material rounded-full"
                  aria-label="Close menu"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className="mt-16 sm:mt-24 flex flex-col gap-8">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.1, duration: 0.4 }}
                  >
                    <button
                      onClick={() => handleNavigation(item)}
                      className="text-4xl sm:text-6xl font-black text-white hover:text-primary transition-all text-left uppercase tracking-tighter w-full group flex items-center gap-6"
                    >
                      <span className="text-primary opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0 duration-500 lowercase font-light italic text-2xl">
                        / 0{index + 1}
                      </span>
                      {item}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="px-6 md:px-10 py-10 glass-material border-t border-white/5"
            >
              <div className="flex justify-between items-center max-w-7xl mx-auto">
                <span className="text-[10px] font-black tracking-[0.3em] uppercase text-white/20">Digital Architecture</span>
                <div className="flex gap-8">
                  <a href="https://github.com/areeza-arshad" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><FiGithub size={20} /></a>
                  <a href="https://linkedin.com/in/areeza-arshad" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><FiLinkedin size={20} /></a>
                  <a href="https://instagram.com/code_withreez" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><FiInstagram size={20} /></a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;