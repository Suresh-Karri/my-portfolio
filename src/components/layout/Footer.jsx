import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

import portfolio from "../../data/portfolio";

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">

      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* Top */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Logo */}
          <div>

            <h2 className="text-3xl font-black bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
                Karri Suresh
            </h2>

            <p className="mt-2 text-slate-400">
              AI Engineer | Machine Learning Engineer
            </p>

          </div>

          {/* Social Icons */}
          <div className="flex gap-5">

            <a
              href={portfolio.contact.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-900 p-4 transition hover:bg-blue-600"
            >
              <FaGithub size={20} />
            </a>

            <a
              href={portfolio.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-slate-900 p-4 transition hover:bg-blue-600"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href={`mailto:${portfolio.contact.email}`}
              className="rounded-full bg-slate-900 p-4 transition hover:bg-blue-600"
            >
              <FaEnvelope size={20} />
            </a>

          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-800"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 md:flex-row">

          <p>
            © {new Date().getFullYear()} Karri Suresh.
            All Rights Reserved.
          </p>

          <p className="flex items-center gap-2">

            Built with

            <FaHeart className="text-red-500" />

            using React & Tailwind CSS

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;