import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import FeaturedProject from './components/sections/FeaturedProject';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import OtherProjects from './components/sections/OtherProjects';

import CustomCursor from './components/ui/CustomCursor';

function App() {
  return (
    <AnimatePresence>
      <div className="min-h-screen bg-surface selection:bg-primary/30 selection:text-white">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <FeaturedProject />
          <OtherProjects/>
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </AnimatePresence>
  );
}

export default App;