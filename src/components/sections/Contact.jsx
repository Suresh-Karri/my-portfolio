import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import portfolio from "../../data/portfolio";

const contacts = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    value: portfolio.contact.email,
    link: `mailto:${portfolio.contact.email}`,
  },
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    value: portfolio.contact.phone,
    link: `tel:${portfolio.contact.phone}`,
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Location",
    value: portfolio.contact.location,
    link: "#",
  },
  {
    icon: <FaGithub />,
    title: "GitHub",
    value: "View Profile",
    link: portfolio.contact.github,
  },
  {
    icon: <FaLinkedin />,
    title: "LinkedIn",
    value: "Connect",
    link: portfolio.contact.linkedin,
  },
];

function Contact() {
  return (
    <motion.section
      id="contact"
      className="bg-slate-950 py-24 px-6"
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold"
        >
          Get In Touch
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-3xl text-center text-slate-400"
        >
          I'm always open to discussing AI, Machine Learning,
          Software Development, internships, and full-time
          opportunities.
        </motion.p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {contacts.map((item) => (

            <motion.a
              key={item.title}
              href={item.link}
              target={
                item.title === "GitHub" ||
                item.title === "LinkedIn"
                  ? "_blank"
                  : undefined
              }
              rel="noreferrer"
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur-xl transition hover:border-blue-500 hover:shadow-[0_0_35px_rgba(59,130,246,.25)]"
            >

              <div className="text-4xl text-blue-400">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-slate-400">
                {item.value}
              </p>

            </motion.a>

          ))}

        </div>

      </div>
    </motion.section>
  );
}

export default Contact;