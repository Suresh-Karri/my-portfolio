import { motion } from "framer-motion";
import {
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiMysql,
} from "react-icons/si";

import {
  FaCode,
  FaBrain,
  FaLaptopCode,
} from "react-icons/fa";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", icon: <FaPython size={32} className="text-yellow-400" /> },
      { name: "Java", icon: <FaJava size={32} className="text-red-500" /> },
      { name: "JavaScript", icon: <FaJs size={32} className="text-yellow-300" /> },
      { name: "HTML5", icon: <FaHtml5 size={32} className="text-orange-500" /> },
      { name: "CSS3", icon: <FaCss3Alt size={32} className="text-blue-400" /> },
      { name: "SQL", icon: <SiMysql size={32} className="text-sky-400" /> },
    ],
  },

  {
    title: "AI / Machine Learning",
    skills: [
      { name: "Machine Learning", icon: <FaBrain size={32} className="text-cyan-400" /> },
      { name: "Deep Learning", icon: <FaBrain size={32} className="text-purple-400" /> },
      { name: "TensorFlow", icon: <SiTensorflow size={32} className="text-orange-400" /> },
      { name: "OpenCV", icon: <FaCode size={32} className="text-green-400" /> },
      { name: "Scikit-learn", icon: <FaLaptopCode size={32} className="text-yellow-400" /> },
      { name: "Pandas", icon: <SiPandas size={32} /> },
      { name: "NumPy", icon: <SiNumpy size={32} className="text-blue-400" /> },
    ],
  },

  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: <FaGitAlt size={32} className="text-orange-500" /> },
      { name: "GitHub", icon: <FaGithub size={32} /> },
      { name: "VS Code", icon: <FaCode size={32} className="text-blue-500" /> },
      { name: "Google Colab", icon: <FaLaptopCode size={32} className="text-yellow-500" /> },
      { name: "Jupyter", icon: <SiJupyter size={32} className="text-orange-400" /> },
    ],
  },
];

function Skills() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold"
        >
          Technical Skills
        </motion.h2>

        <p className="mt-6 text-center text-slate-400 max-w-3xl mx-auto">
          Technologies and tools I use to build AI-powered and modern web applications.
        </p>

        <div className="mt-16 space-y-12">

          {categories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >

              <h3 className="mb-8 text-2xl font-bold text-blue-400">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">

                {category.skills.map((skill) => (

                  <div
                    key={skill.name}
                    className="group rounded-2xl border border-slate-800 bg-slate-950/60 p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,.25)]"
                  >

                    <div className="flex justify-center">
                      {skill.icon}
                    </div>

                    <p className="mt-4 font-medium text-slate-300 group-hover:text-white">
                      {skill.name}
                    </p>

                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default Skills;