import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaTimes } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          initial={{ scale: .9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: .9, opacity: 0 }}
          className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-slate-900 border border-slate-700"
        >

          <button
            onClick={onClose}
            className="absolute right-5 top-5 rounded-full bg-slate-800 p-3 hover:bg-slate-700"
          >
            <FaTimes />
          </button>

          <img
            src={project.image}
            alt={project.title}
            className="h-80 w-full object-cover"
          />

          <div className="p-10">

            <span className="rounded-full bg-blue-600 px-4 py-2 text-sm">
              {project.category}
            </span>

            <h2 className="mt-6 text-4xl font-bold">
              {project.title}
            </h2>

            <p className="mt-6 text-slate-300 leading-8">
              {project.description}
            </p>

            {project.accuracy && (
              <div className="mt-8 inline-flex rounded-full bg-emerald-500/20 px-5 py-2 text-emerald-400">
                ⭐ Accuracy : {project.accuracy}
              </div>
            )}

            {/* Project Information */}

            <h3 className="mt-10 text-2xl font-bold">
              Project Information
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-4">

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
                <p className="text-sm text-slate-400">Role</p>
                <p className="mt-2 font-semibold text-blue-400">
                  {project.role}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
                <p className="text-sm text-slate-400">Year</p>
                <p className="mt-2 font-semibold text-blue-400">
                  {project.year}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
                <p className="text-sm text-slate-400">Status</p>
                <p className="mt-2 font-semibold text-emerald-400">
                  {project.status}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-center">
                <p className="text-sm text-slate-400">Category</p>
                <p className="mt-2 font-semibold text-blue-400">
                  {project.category}
                </p>
              </div>

            </div>
            <h3 className="mt-12 text-2xl font-bold">
              Technologies
            </h3>

            <div className="mt-6 flex flex-wrap gap-4">

              {project.technologies.map((tech) => (

                <span
                  key={tech}
                  className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-500/20"
                >
                  {tech}
                </span>

              ))}

            </div>

            <h3 className="mt-12 text-2xl font-bold">
              Project Overview
            </h3>

            <p className="mt-5 leading-8 text-slate-300">
              {project.overview}
            </p>

            <h3 className="mt-12 text-2xl font-bold">
              Key Features
            </h3>

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              {project.features.map((feature) => (

                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                >
                  <span className="text-emerald-400 text-lg">✔</span>

                  <span className="text-slate-300">
                    {feature}
                  </span>

                </div>

              ))}

            </div>

            <div className="mt-12">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105 active:scale-95"
              >
                <FaGithub />
                  Source Code
              </a>

            </div>

          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ProjectModal;