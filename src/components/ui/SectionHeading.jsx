import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mb-20"
    >
      <h2 className="text-display text-text-primary tracking-tight mb-4 group inline-block">
        {title}
        <div className="w-1/3 h-1 bg-primary mx-auto mt-6 rounded-full group-hover:w-full transition-all duration-500 ease-out" />
      </h2>
      
      {subtitle && (
        <p className="text-subheading text-text-secondary max-w-2xl mx-auto mt-6">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;