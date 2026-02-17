import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Experience", id: "work" },
    { label: "Projects", id: "projects" },
    { label: "Articles", id: "articles" },
    { label: "Skills", id: "skills" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div
          className="text-2xl font-bold tracking-tighter cursor-pointer flex items-center gap-2"
          onClick={() => setActivePage("home")}
        >
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
            SK
          </div>
          <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent uppercase text-sm font-black tracking-widest">
            Salam Domingo Kling
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`text-xs uppercase tracking-widest font-medium transition-all ${
                activePage === item.id ? "text-blue-500" : "text-slate-400 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}

        <a
  href="/UPDATED RESUME_KLING, SALAM DOMINGO_01172026.pdf"
  download="Salam_Domingo_Resume_2026.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="px-5 py-2 bg-blue-600 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20"
>
  Resume
</a>

        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen((v) => !v)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-slate-900 border-b border-white/10 md:hidden p-6 flex flex-col gap-6 items-center"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setIsOpen(false);
                }}
                className={`text-sm uppercase tracking-widest font-bold ${
                  activePage === item.id ? "text-blue-500" : "text-slate-400"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
