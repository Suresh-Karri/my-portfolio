import { motion } from "framer-motion";

function SectionDivider() {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mx-auto my-16 h-[2px] w-32 origin-center rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"
    />
  );
}

export default SectionDivider;