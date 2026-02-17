import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { DATA } from "../data";
import ProjectModal from "../components/ProjectModal";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ["All", "AI", "Data Analytics", "Automation"];

  const filtered =
    filter === "All" ? DATA.projects : DATA.projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="py-20 max-w-7xl mx-auto px-4 min-h-screen">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-5xl font-black text-white mb-4">PORTFOLIO</h2>
            <p className="text-slate-400 max-w-xl italic">
              Commercial projects focused on scale, performance, and measurable business impact.
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  filter === cat ? "bg-blue-600 text-white" : "bg-white/5 text-slate-400 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(proj)}
            >
              <div className="relative overflow-hidden rounded-3xl aspect-square mb-6">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-slate-900">
                    <ArrowRight />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <div className="text-blue-500 font-bold text-[10px] uppercase tracking-widest mb-1">
                    {proj.category}
                  </div>
                  <h3 className="text-2xl font-black text-white group-hover:text-blue-400 transition-colors">
                    {proj.title}
                  </h3>
                </div>
                <ExternalLink className="text-slate-700 group-hover:text-white transition-colors" size={20} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
