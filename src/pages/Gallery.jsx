import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { DATA } from "../data";

export default function Gallery() {
  const [activeImg, setActiveImg] = useState(null);
  const [filter, setFilter] = useState("All");

  const tabs = ["All", "Work", "Personal", "Events"];
  const filtered = filter === "All" ? DATA.gallery : DATA.gallery.filter((i) => i.type === filter);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-5xl font-black text-white uppercase mb-4">Gallery</h2>
          <p className="text-slate-400">Capturing the journey, the teamwork, and the craft.</p>
        </div>

        <div className="flex gap-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`text-xs font-black uppercase tracking-widest ${
                filter === tab ? "text-blue-500 border-b-2 border-blue-500" : "text-slate-500 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer"
            onClick={() => setActiveImg(item)}
          >
            <img
              src={item.url}
              className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
              <span className="text-blue-400 text-[10px] font-black uppercase mb-1 tracking-widest">
                {item.type}
              </span>
              <p className="text-white text-sm font-medium">{item.caption}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-950/98 flex items-center justify-center p-4 md:p-10"
            onClick={() => setActiveImg(null)}
          >
            <button className="absolute top-10 right-10 text-white">
              <X size={32} />
            </button>

            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={activeImg.url}
              className="max-w-full max-h-full object-contain rounded-lg"
              alt=""
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
