import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        className="relative bg-slate-900 w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden border border-white/10 shadow-2xl overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="h-64 md:h-full relative">
            <img src={project.image} className="w-full h-full object-cover" alt="" />
          </div>

          <div className="p-8 md:p-12">
            <div className="text-blue-500 font-black uppercase text-xs tracking-widest mb-4">
              Case Study
            </div>
            <h2 className="text-4xl font-black text-white mb-8 leading-tight">{project.title}</h2>

            <div className="space-y-8">
              <section>
                <h4 className="text-slate-500 uppercase font-black text-[10px] tracking-widest mb-3">
                  Context
                </h4>
                <p className="text-slate-300 leading-relaxed">{project.problem}</p>
              </section>

              <section>
                <h4 className="text-slate-500 uppercase font-black text-[10px] tracking-widest mb-3">
                  The Solution
                </h4>
                <p className="text-slate-300 leading-relaxed">{project.solution}</p>
              </section>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-slate-500 uppercase font-black text-[10px] tracking-widest mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-white/5 rounded text-[10px] font-bold text-blue-400 border border-white/5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-slate-500 uppercase font-black text-[10px] tracking-widest mb-3">
                    Outcome
                  </h4>
                  <p className="text-green-400 font-black text-sm">{project.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
