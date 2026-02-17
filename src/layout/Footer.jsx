import { Github, Linkedin, Mail } from "lucide-react";
import { DATA } from "../data";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="text-white font-black uppercase text-sm tracking-widest">
            {DATA.profile.name}
          </div>
          <div className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">
            {DATA.profile.title}
          </div>
        </div>

        <div className="flex gap-8">
          <a href={DATA.profile.linkedin} className="text-slate-500 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href={DATA.profile.github} className="text-slate-500 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href={`mailto:${DATA.profile.email}`} className="text-slate-500 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
        </div>

       <div className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">
  © {new Date().getFullYear()} {DATA.profile.name}. All Rights Reserved.
</div>

      </div>
    </footer>
  );
}
