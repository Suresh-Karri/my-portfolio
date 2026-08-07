import { motion } from "framer-motion";

const techStack = [
  { name: "Python", top: "5%", left: "40%" },
  { name: "AI", top: "28%", left: "0%" },
  { name: "OpenCV", top: "28%", right: "0%" },
  { name: "ML", bottom: "28%", left: "0%" },
  { name: "SQL", bottom: "28%", right: "0%" },
  { name: "React", bottom: "5%", left: "40%" },
];

function ProfileCard() {
  return (
    <div className="relative flex items-center justify-center w-full h-[550px]">

      {/* Glow */}
      <div className="absolute w-[360px] h-[360px] rounded-full bg-blue-500/20 blur-3xl"></div>

      {/* Animated Image */}
      <motion.img
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        src="/images/profile.png"
        alt="Karri Suresh"
        className="relative z-10 w-[340px] h-[340px] rounded-full object-cover border-4 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,.45)]"
      />

      {techStack.map((item) => (
        <motion.div
          key={item.name}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          style={item}
          className="absolute rounded-full bg-slate-900/80 border border-blue-500/20 px-4 py-2 text-sm text-blue-300 backdrop-blur"
        >
          {item.name}
        </motion.div>
      ))}

    </div>
  );
}

export default ProfileCard;