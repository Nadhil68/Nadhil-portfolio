import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 24, stiffness: 260, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect touch device
    const checkTouch = () => {
      setIsTouch(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth < 768
      );
    };

    checkTouch();
    window.addEventListener('resize', checkTouch);

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);

      // Check hovered element
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('[data-cursor-text], a, button, [role="button"]') as HTMLElement | null;

      if (interactiveEl) {
        setIsHovered(true);
        const text = interactiveEl.getAttribute('data-cursor-text') || (interactiveEl.tagName === 'A' || interactiveEl.tagName === 'BUTTON' ? 'EXPLORE' : 'VIEW');
        setCursorText(text);

        // Magnetic attraction: pull cursor toward the center of magnetic navigation items
        const isMagneticNav = interactiveEl.closest('[data-magnetic-nav="true"]') || interactiveEl.getAttribute('data-magnetic-nav') === 'true';
        if (isMagneticNav) {
          const rect = (interactiveEl.closest('[data-magnetic-nav="true"]') || interactiveEl).getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const pulledX = e.clientX + (centerX - e.clientX) * 0.38;
          const pulledY = e.clientY + (centerY - e.clientY) * 0.38;
          mouseX.set(pulledX);
          mouseY.set(pulledY);
          return;
        }
      } else {
        setIsHovered(false);
        setCursorText('');
      }

      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouch || !isVisible) return null;

  return (
    <>
      {/* Primary animated cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 rounded-full backdrop-blur-[2px] transition-colors duration-200"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          width: isHovered ? (cursorText.length > 5 ? 84 : 64) : 12,
          height: isHovered ? (cursorText.length > 5 ? 84 : 64) : 12,
          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.85)',
          border: isHovered ? '1px solid rgba(255, 255, 255, 0.35)' : 'none',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        {isHovered && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono tracking-widest text-white uppercase select-none font-medium text-center px-1"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Tiny sharp center dot when hovering */}
      {isHovered && (
        <motion.div
          className="fixed top-0 left-0 w-1.5 h-1.5 bg-amber-400 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2"
          style={{ x: mouseX, y: mouseY }}
        />
      )}
    </>
  );
}
