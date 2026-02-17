import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { DATA } from "../data";
import ArticleDetail from "../components/ArticleDetail";

export default function Articles() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  if (selectedArticle) {
    return <ArticleDetail article={selectedArticle} onBack={() => setSelectedArticle(null)} />;
  }

  return (
    <section className="py-20 max-w-4xl mx-auto px-4 min-h-screen">
      <div className="mb-16">
        <h2 className="text-5xl font-black text-white mb-6 uppercase">Thinking</h2>
        <p className="text-slate-400 text-lg">
          Deep dives into AI engineering, process optimization, and the philosophy of digital craftsmanship.
        </p>
      </div>

      <div className="space-y-12">
        {DATA.articles.map((art, i) => (
          <motion.article
            key={art.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedArticle(art)}
            className="group cursor-pointer p-8 bg-white/5 border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all"
          >
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">
              <span className="text-blue-500">{art.category}</span>
              <span>•</span>
              <span>{art.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock size={12} /> {art.readTime}
              </span>
            </div>

            <h3 className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors mb-4 leading-tight">
              {art.title}
            </h3>

            <p className="text-slate-400 leading-relaxed mb-6 line-clamp-2">{art.excerpt}</p>

            <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Read Article <ArrowRight size={14} className="text-blue-500" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
