import { motion } from "framer-motion";
import { useState } from "react";
import portfolio from "../../data/portfolio";

import PremiumProjectCard from "../ui/PremiumProjectCard";
import ProjectModal from "../ui/ProjectModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section
      id="projects"
      className="bg-slate-950 py-24 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold"
        >
          Featured Projects
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-center text-slate-400 max-w-3xl mx-auto"
        >
          Projects that showcase my expertise in Artificial Intelligence,
          Machine Learning, and Software Development.
        </motion.p>

        <div className="mt-20 space-y-10">
          {portfolio.projects.map((project) => (
            <PremiumProjectCard
              key={project.id}
              project={project}
              onViewDetails={setSelectedProject}
            />
          ))}
        </div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </motion.section>
  );
}

export default Projects;