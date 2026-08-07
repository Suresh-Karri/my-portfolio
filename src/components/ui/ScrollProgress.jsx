import { motion, useScroll } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9999] h-1 origin-left bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}

export default ScrollProgress;