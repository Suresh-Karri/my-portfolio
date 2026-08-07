import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function PremiumProjectCard({ project, onViewDetails }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-blue-500 hover:shadow-[0_0_45px_rgba(59,130,246,.30)]">

      <div className="relative overflow-hidden">

      <img
        src={project.image}
        alt={project.title}
        className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
      />

      <div className="absolute top-5 right-5 rounded-full bg-emerald-500/90 px-3 py-1 text-xs font-semibold text-white">
        {project.status}
      </div>

    </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-4 text-slate-400 leading-7">
          {project.description}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {project.stats?.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-center"
            >
              <div className="text-lg font-bold text-blue-400">
                {stat.value}
              </div>

              <div className="text-xs text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-slate-400 leading-7">
          {project.overview}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-500/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex gap-4">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105 active:scale-95"
          >
            <FaGithub size={18} />
            Source Code
          </a>

          <button
            onClick={() => onViewDetails(project)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
          >
            <ExternalLink size={18} />
            Case Study
          </button>

        </div>

            </div>
            </div>
        );
    }

export default PremiumProjectCard;