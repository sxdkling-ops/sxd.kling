import { ArrowRight, Terminal, Calendar, Clock } from "lucide-react";

export default function ArticleDetail({ article, onBack }) {
  if (!article) return null;

  const {
    title,
    category,
    date,
    readTime,
    excerpt,
    content,
    author = "Salam Domingo",
    coreTakeaway = "Clear thinking, structured systems, and intentional design turn good ideas into scalable impact.",
    tags = [],
  } = article;

  const renderContent = () => {
    return content.split("\n\n").map((block, i) => {
      const trimmed = block.trim();

      // Detect simple list items (lines starting with - or numbers)
      if (/^(\d+\)|-|\*)/.test(trimmed)) {
        const lines = trimmed.split("\n");
        return (
          <ul key={i} className="list-disc list-inside text-slate-400 space-y-2">
            {lines.map((line, idx) => (
              <li key={idx}>{line.replace(/^(\d+\)|-|\*)\s*/, "")}</li>
            ))}
          </ul>
        );
      }

      return (
        <p key={i} className="text-slate-400 leading-relaxed text-lg">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div className="py-32 max-w-3xl mx-auto px-4 min-h-screen">
      <button
        onClick={onBack}
        className="mb-12 flex items-center gap-2 text-slate-500 hover:text-white transition-colors uppercase text-xs font-black tracking-widest"
      >
        <ArrowRight className="rotate-180" size={16} /> All Insights
      </button>

      <div className="text-blue-500 font-black uppercase text-xs tracking-widest mb-4">
        {category}
      </div>

      <h1 className="text-5xl font-black text-white mb-8 leading-[1.1]">
        {title}
      </h1>

      <div className="flex items-center gap-6 mb-16 pb-8 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white">
            {author
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div>
            <div className="text-white text-sm font-bold">{author}</div>
            <div className="flex items-center gap-4 text-slate-500 text-[10px] uppercase font-bold tracking-widest">
              <span className="flex items-center gap-1">
                <Calendar size={12} /> {date}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} /> {readTime}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="prose prose-invert prose-blue max-w-none">
        {excerpt && (
          <p className="text-xl text-slate-300 leading-relaxed mb-8 italic border-l-4 border-blue-600 pl-6 py-2">
            {excerpt}
          </p>
        )}

        <div className="space-y-6">{renderContent()}</div>

        {tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-3">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded-full border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-16 p-8 bg-slate-900 rounded-3xl border border-white/5">
          <h4 className="text-white font-bold mb-4 flex items-center gap-2">
            <Terminal size={18} className="text-blue-500" /> Core Takeaway
          </h4>
          <p className="text-slate-400 text-sm">{coreTakeaway}</p>
        </div>
      </div>
    </div>
  );
}
