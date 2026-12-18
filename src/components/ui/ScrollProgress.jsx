import { motion, useScroll, useSpring } from "framer-motion";

// Thin gradient bar at the very top that fills as the page scrolls.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-teal via-sky-300 to-violet"
    />
  );
};

export default ScrollProgress;
