import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DATA } from "../data";
import { useTypewriter } from "../hooks/useTypewriter";

export default function Home({ onAction }) {
  const phrases = ["AI Integration", "Data Analytics", "Automation Systems", "RAG Architectures", "Web Applications"];
  const text = useTypewriter(phrases, 100, 2000);

  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        {/* Main Hero Container */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 max-w-7xl w-full">
          
          {/* --- PROFILE IMAGE SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative group"
          >
            {/* Animated Background Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl transform lg:-rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="/profile.png" // Ensure this matches your filename in /public
                alt="Salam Domingo Kling"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              {/* Overlay Gradient for a tech look */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            </div>
          </motion.div>

          {/* --- TEXT CONTENT SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left flex-1"
          >
            <span className="text-blue-500 font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              Welcome to My Digital Space
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
              SALAM DOMINGO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 italic">
                KLING
              </span>
            </h1>

            <div className="h-12 flex items-center justify-center lg:justify-start text-xl md:text-3xl font-light text-slate-300 mb-10">
              Specializing in{" "}
              <span className="text-white font-bold ml-3 border-b-4 border-blue-600 pb-1">{text}</span>
              <span className="w-1 h-8 bg-blue-600 ml-1 animate-pulse" />
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button
                onClick={() => onAction("projects")}
                className="group px-8 py-4 bg-blue-600 text-white rounded font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-500 transition-all transform hover:-translate-y-1"
              >
                Explore Work <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onAction("articles")}
                className="px-8 py-4 bg-transparent border-2 border-slate-700 text-white rounded font-black uppercase tracking-widest hover:border-white transition-all transform hover:-translate-y-1"
              >
                Insights
              </button>
            </div>
          </motion.div>
        </div>

        {/* --- STATS SECTION --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 w-full max-w-4xl">
          {DATA.profile.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-6 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-sm"
            >
              <div className="text-3xl font-black text-white mb-1">
                {stat.value}
                {stat.suffix}
              </div>
              <div className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

{/* --- SCRIPTURE SECTION --- */}
<section className="py-20 max-w-4xl mx-auto px-4 text-center">
  <h2 className="text-xs font-black uppercase tracking-[0.4em] text-blue-500 mb-6">
    Scripture
  </h2>

  <p className="text-2xl md:text-4xl text-white font-light leading-snug">
    “Commit to the Lord whatever you do, and He will establish your plans.”
    <br />
    <span className="text-blue-500 font-bold text-xl">
      — Proverbs 16:3
    </span>
  </p>
</section>

    </>
  );
}