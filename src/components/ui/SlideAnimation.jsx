import React from 'react';
import { motion } from 'framer-motion';

const SlideAnimation = ({ children, direction = 'down', delay = 0, duration = 0.8 }) => {
  const directions = {
    down: { y: -32, opacity: 0 },
    up: { y: 32, opacity: 0 },
    left: { x: -32, opacity: 0 },
    right: { x: 32, opacity: 0 }
  };

  return (
    <motion.div
      initial={directions[direction]}
      whileInView={{ x: 0, y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default SlideAnimation;