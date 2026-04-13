import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 400, damping: 40, mass: 0.5 };
  const quickX = useSpring(mouseX, springConfig);
  const quickY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsHidden(false);

      const target = e.target;
      const isSelectable = window.getComputedStyle(target).cursor === 'pointer' || 
                           target.tagName === 'A' || 
                           target.tagName === 'BUTTON';
      setIsPointer(isSelectable);
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        left: quickX,
        top: quickY,
        opacity: isHidden ? 0 : 1,
      }}
      animate={{
        scale: isPointer ? 2.5 : 1,
        backgroundColor: isPointer ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 1)",
        mixBlendMode: isPointer ? "difference" : "normal",
        border: isPointer ? "1px solid rgba(255, 255, 255, 0.5)" : "none",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed pointer-events-none z-[9999] w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block"
    >
      <motion.div 
        animate={{ scale: isPointer ? 0.2 : 0 }}
        className="w-full h-full bg-white rounded-full opacity-50"
      />
    </motion.div>
  );
};

export default CustomCursor;
