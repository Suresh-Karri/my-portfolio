import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

function Education() {
  return (
    <section
      id="education"
      className="bg-slate-900 py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold"
        >
          Education
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-center text-slate-400 max-w-2xl mx-auto"
        >
          My academic journey has provided a strong foundation in Artificial
          Intelligence, Data Science, and Software Development.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 rounded-3xl border border-slate-800 bg-slate-950/60 p-8 backdrop-blur-xl"
        >

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-blue-600 p-4">
              <GraduationCap size={34} />
            </div>

            <div>
              <h3 className="text-3xl font-bold">
                B.Tech – Artificial Intelligence & Data Science
              </h3>

              <p className="mt-1 text-blue-400 text-lg">
                Sagi Ramakrishnam Raju (SRKR) Engineering College
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">

            <div className="rounded-2xl bg-slate-900 p-5">
              <Calendar className="text-blue-400 mb-3" />
              <h4 className="font-semibold">Duration</h4>
              <p className="text-slate-400 mt-2">
                2022 – 2026
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 p-5">
              <Award className="text-blue-400 mb-3" />
              <h4 className="font-semibold">CGPA</h4>
              <p className="text-slate-400 mt-2">
                9.19 / 10
              </p>
            </div>

            <div className="rounded-2xl bg-slate-900 p-5">
              <MapPin className="text-blue-400 mb-3" />
              <h4 className="font-semibold">Location</h4>
              <p className="text-slate-400 mt-2">
                Bhimavaram, Andhra Pradesh
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Education;