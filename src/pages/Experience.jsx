import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DATA } from "../data";

export default function Experience() {
  return (
    <section className="py-20 max-w-5xl mx-auto px-4">
      <div className="mb-16">
        <h2 className="text-4xl font-black text-white mb-4">PROFESSIONAL JOURNEY</h2>
        <div className="w-20 h-1 bg-blue-600" />
      </div>

      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-0 md:pl-0">
        {DATA.experience.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="mb-16 relative pl-10"
          >
            <div className="absolute -left-[11px] top-2 w-5 h-5 bg-blue-600 rounded-full border-4 border-slate-950 shadow-lg shadow-blue-500/50" />

            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
              <div>
                <h3 className="text-2xl font-black text-white">{exp.role}</h3>
                <p className="text-blue-400 font-bold tracking-widest uppercase text-sm">
                  {exp.company}
                </p>

                {(exp.employmentType || exp.location) && (
                  <p className="text-slate-500 text-xs font-bold mt-1">
                    {exp.employmentType ? exp.employmentType : ""}
                    {exp.employmentType && exp.location ? " • " : ""}
                    {exp.location ? exp.location : ""}
                  </p>
                )}
              </div>

              <div className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-400 font-bold w-fit">
                {exp.period}
              </div>
            </div>

            <p className="text-slate-400 mb-6 max-w-3xl italic">{exp.description}</p>

            <ul className="space-y-3">
              {exp.achievements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {exp.skills?.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {exp.skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold text-blue-300 border border-white/5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
