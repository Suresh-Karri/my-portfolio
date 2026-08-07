import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-black tracking-wide"
        >
          <span className="text-blue-500">K</span>S
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8">

          {navLinks.map((item) => (

            <li key={item.id}>

              <a
                href={`#${item.id}`}
                className={`relative transition ${
                  active === item.id
                    ? "text-blue-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}

                {active === item.id && (
                  <span className="absolute left-0 -bottom-2 h-[2px] w-full bg-blue-500 rounded-full"></span>
                )}

              </a>

            </li>

          ))}

        </ul>

        {/* Resume Button */}
        <a
            href="/resume/SURESH_KARRI_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center rounded-xl bg-blue-600 px-5 py-2 font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105 active:scale-95"
            >
            Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {isOpen && (

        <div className="lg:hidden border-t border-slate-800 bg-slate-900">

          {navLinks.map((item) => (

            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsOpen(false)}
              className={`block px-6 py-4 ${
                active === item.id
                  ? "text-blue-400"
                  : "text-slate-300"
              }`}
            >
              {item.label}
            </a>

          ))}
          <a
            href="/resume/SURESH_KARRI_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="block px-6 py-4 font-semibold text-blue-400 border-t border-slate-800"
            >
            📄 Resume
        </a>

        </div>

      )}

    </header>
  );
}

export default Navbar;