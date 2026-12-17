import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import './DesktopCursor.css';

export function DesktopCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerMode = () => {
      setEnabled(finePointer.matches && !prefersReducedMotion);
    };

    syncPointerMode();
    finePointer.addEventListener('change', syncPointerMode);
    return () => finePointer.removeEventListener('change', syncPointerMode);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target;
      const isInteractiveTarget = Boolean(
        target instanceof Element &&
          target.closest('a, button, [role="button"], summary')
      );
      setInteractive(isInteractiveTarget);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <motion.div
      className={`desktop-cursor${visible ? ' is-visible' : ''}${
        interactive ? ' is-interactive' : ''
      }`}
      style={{ x: springX, y: springY }}
      aria-hidden="true"
    >
      <span className="desktop-cursor-ring" />
      <span className="desktop-cursor-dot" />
    </motion.div>
  );
}
