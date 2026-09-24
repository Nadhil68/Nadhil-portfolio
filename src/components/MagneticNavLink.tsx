import { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';

interface MagneticNavLinkProps {
  label: string;
  href: string;
  isActive: boolean;
  onClick?: () => void;
}

export default function MagneticNavLink({
  label,
  href,
  isActive,
  onClick,
}: MagneticNavLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Framer Motion spring config for pronounced tactile pull
  const springConfig = { damping: 15, stiffness: 240, mass: 0.12 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = clientX - centerX;
    const deltaY = clientY - centerY;

    // Pronounced magnetic factor pulling the item toward the cursor
    x.set(deltaX * 0.42);
    y.set(deltaY * 0.42);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      data-cursor-text={label}
      data-magnetic-nav="true"
      className="relative px-3.5 py-1.5 text-xs font-mono tracking-widest uppercase transition-colors inline-block select-none group"
    >
      {/* Magnetic glowing ambient background capsule on hover */}
      {isHovered && (
        <motion.span
          layoutId="navHoverCapsule"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', damping: 22, stiffness: 350 }}
          className="absolute inset-0 rounded-lg bg-white/[0.08] border border-white/[0.14] -z-10 shadow-[0_0_16px_rgba(245,158,11,0.12)] backdrop-blur-sm"
        />
      )}

      {/* Text label with responsive color shift */}
      <span
        className={`relative z-10 transition-colors duration-200 ${
          isActive
            ? 'text-amber-400 font-semibold drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]'
            : isHovered
            ? 'text-white font-medium'
            : 'text-zinc-400'
        }`}
      >
        {label}
      </span>

      {/* Active indicator bar */}
      {isActive && (
        <motion.span
          layoutId="navActiveLine"
          className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-amber-500 via-amber-400 to-amber-300 rounded-full"
          transition={{ type: 'spring', damping: 24, stiffness: 300 }}
        />
      )}
    </motion.a>
  );
}
