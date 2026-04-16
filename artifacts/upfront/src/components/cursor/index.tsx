import React, { useEffect, useState, useRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function Cursor() {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 150, mass: 1 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if it's a touch device
    const checkMobile = () => {
      const match = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(match);
      if (!match) {
        document.body.style.cursor = 'none';
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
      document.body.style.cursor = 'auto';
    };
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const magnetic = target.closest('[data-magnetic]');
      const clickable = target.closest('a, button, [role="button"]');
      
      if (magnetic || clickable) {
        setIsHovering(true);
        if (clickable) setIsViewMode(true);
      } else {
        setIsHovering(false);
        setIsViewMode(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile, cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[100] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isHovering ? 0 : 1,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full border-2 border-accent pointer-events-none z-[99] flex items-center justify-center font-bold text-accent text-[10px]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          width: isViewMode ? 60 : isHovering ? 80 : 40,
          height: isViewMode ? 60 : isHovering ? 80 : 40,
          backgroundColor: isHovering ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
          transition: 'width 0.3s, height 0.3s, background-color 0.3s'
        }}
      >
        {isViewMode && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>GO</motion.span>}
      </motion.div>
    </>
  );
}
