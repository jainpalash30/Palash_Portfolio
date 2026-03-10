import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const glowX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.4 });
  const glowY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.4 });
  const ringX = useSpring(cursorX, { stiffness: 210, damping: 32, mass: 0.6 });
  const ringY = useSpring(cursorY, { stiffness: 210, damping: 32, mass: 0.6 });

  const interactiveSelector = useMemo(
    () => 'a, button, input, textarea, select, [role="button"], .interactive',
    []
  );

  useEffect(() => {
    const media = window.matchMedia("(pointer:fine)");
    setEnabled(media.matches);

    const onMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };

    const onOver = (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      setHovering(Boolean(target.closest(interactiveSelector)));
    };

    const onLeave = () => setHovering(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onLeave, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [cursorX, cursorY, interactiveSelector]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[80] hidden h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/35 blur-md md:block"
        style={{ x: glowX, y: glowY }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed z-[81] hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/80 md:block"
        style={{
          x: ringX,
          y: ringY,
          width: hovering ? 42 : 24,
          height: hovering ? 42 : 24,
          opacity: hovering ? 1 : 0.7
        }}
      />
    </>
  );
}
