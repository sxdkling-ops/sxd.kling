import { motion } from "framer-motion";
import { Cpu, Code, BarChart3, Database, Award, Settings } from "lucide-react";
import { DATA } from "../data";

export default function Skills() {
  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">
          Technical Stack
        </h2>
        <p className="text-slate-400">Enterprise tools and architectural expertise</p>
      </div>

      {/* centered row, no scrollbars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-center">

        {DATA.skills.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="w-full max-w-[300px] h-full p-8 bg-slate-900 border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all group"
          >
         <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
            {i === 0 && <Cpu size={24} />}
            {i === 1 && <BarChart3 size={24} />}
            {i === 2 && <Code size={24} />}
            {i === 3 && <Database size={24} />}
            {i === 4 && <Settings size={24} />}
            </div>


            <h3 className="text-white font-black text-lg mb-6 uppercase tracking-wider">
              {cat.category}
            </h3>

            <ul className="space-y-3">
              {cat.items.map((skill, si) => (
                <li key={si} className="text-slate-400 text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* credentials */}
      <div className="mt-20">
        <h3 className="text-center text-slate-500 uppercase tracking-[0.4em] font-bold text-xs mb-10">
          Trusted Credentials
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {DATA.certificates.map((cert, ci) => (
            <div
              key={ci}
              className="flex items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/5"
            >
              <Award className="text-blue-500 w-10 h-10 shrink-0" />
              <div>
                <div className="text-white font-bold text-sm leading-tight">{cert.title}</div>
                <div className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter mt-1">
                  {cert.issuer} • {cert.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
