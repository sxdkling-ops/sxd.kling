import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail } from "lucide-react";

import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

import Home from "./pages/Home";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Articles from "./pages/Articles";
import Skills from "./pages/Skills";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Chatbot from "./components/Chatbot";


import { useScrollToTop } from "./hooks/useScrollToTop";


export default function App() {
  const [activePage, setActivePage] = useState("home");

  useScrollToTop([activePage]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500 selection:text-white">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activePage === "home" && <Home onAction={setActivePage} />}
            {activePage === "work" && <Experience />}
            {activePage === "projects" && <Projects />}
            {activePage === "articles" && <Articles />}
            {activePage === "skills" && <Skills />}
            {activePage === "gallery" && <Gallery />}
            {activePage === "contact" && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
<Chatbot />
      <div className="fixed bottom-8 right-8 z-40 md:hidden">
        <button
          onClick={() => setActivePage("contact")}
          className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-500/40"
        >
          <Mail />
        </button>
      </div>
    </div>
  );
}
