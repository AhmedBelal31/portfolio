import { useEffect, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export function SpotlightCursor() {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(232, 106, 51, 0.13), transparent 70%)`;

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  return (
    <>
      <motion.div
        className="ambient-spotlight"
        style={{ background: spotlightBg, opacity: visible ? 1 : 0 }}
        aria-hidden="true"
      />
      <motion.div
        className="cursor-ring"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        aria-hidden="true"
      />
    </>
  );
}
