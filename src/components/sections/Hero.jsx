import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import portfolio from "../../data/portfolio";
import Background from "../ui/Background";

const skills = [
  "Python",
  "Java",
  "Machine Learning",
  "Artificial Intelligence",
  "OpenCV",
  "SQL",
];

function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }} 
      >
      <Background />

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-300"
        >
          🚀 Available for AI Engineer Opportunities
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 text-slate-400 text-xl"
        >
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-3 text-6xl md:text-8xl font-black"
        >
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {portfolio.personal.name}
          </span>
        </motion.h1>

        {/* Typing Role */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-3xl font-semibold text-blue-400"
        >
          <Typewriter
            words={[
              "AI Engineer",
              "Machine Learning Engineer",
              "Software Developer",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1800}
          />
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-slate-300"
        >
          {portfolio.hero.description}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-xl border border-slate-700 px-7 py-3 font-semibold transition-all duration-300 hover:bg-slate-800 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            View Projects
            <ArrowRight size={18} />
          </a>

          <a
            href="/resume/SURESH_KARRI_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 px-7 py-3 font-semibold transition-all duration-300 hover:bg-slate-800 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Download size={18} />
            Download Resume
          </a>
        </motion.div>

        {/* Skill Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white"
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Hero;