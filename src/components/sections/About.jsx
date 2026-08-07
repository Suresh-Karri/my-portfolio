import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Briefcase,
  Award,
} from "lucide-react";

const cards = [
  {
    icon: <GraduationCap size={28} />,
    title: "Education",
    value: (
        <>
            <div className="font-semibold text-white">
                B.Tech in Artificial Intelligence & Data Science
            </div>

            <div className="mt-2 text-slate-400">
                Sagi Ramakrishnam Raju (SRKR) Engineering College
            </div>

            <div className="mt-2 text-slate-500 text-sm">
                2022 – 2026
            </div>
        </>
    ),
  },
  {
    icon: <Award size={28} />,
    title: "CGPA",
    value: "9.19 / 10",
  },
  {
    icon: <MapPin size={28} />,
    title: "Location",
    value: "Bobbili, Andhra Pradesh",
  },
  {
    icon: <Briefcase size={28} />,
    title: "Focus",
    value: "AI Engineer",
  },
];

function About() {
  return (
    <motion.section
      id="about"
      className="bg-slate-950 py-24 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:0.6}}
          className="text-4xl md:text-5xl font-bold text-center"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{opacity:0}}
          whileInView={{opacity:1}}
          viewport={{once:true}}
          transition={{delay:0.2}}
          className="mt-8 text-slate-300 text-lg leading-8 text-center max-w-4xl mx-auto"
        >
          I am a B.Tech graduate in Artificial Intelligence &
          Data Science with a CGPA of 9.19. Passionate about
          Artificial Intelligence, Machine Learning, and
          Software Development, I enjoy building intelligent
          applications that solve real-world problems.
          My interests include AI, Computer Vision,
          Data Science, and modern web technologies.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">

          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{opacity:0,y:40}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{delay:index*0.1}}
              whileHover={{
                y:-8,
                scale:1.03
              }}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl p-6 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.25)]">

              <div className="text-blue-400">
                {card.icon}
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {card.title}
              </h3>

              <div className="mt-2 text-slate-400">
                {card.value}
            </div>

            </motion.div>
          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default About;