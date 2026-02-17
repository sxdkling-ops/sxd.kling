import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin, Facebook } from "lucide-react";
import { DATA } from "../data";

export default function Contact() {
  return (
    <section className="py-20 max-w-5xl mx-auto px-4 flex flex-col items-center justify-center text-center min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="p-16 rounded-[4rem] border-2 border-white/5 bg-gradient-to-br from-blue-600/10 to-transparent w-full"
      >
        <h2 className="text-6xl font-black text-white mb-8">LET'S CONNECT</h2>

        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-16 italic">
  "Open to opportunities in AI development, data analytics, and digital application projects where I can build practical solutions, automate workflows, and turn data into real impact."
</p>


        <div className="grid md:grid-cols-4 gap-8">
          
          {/* EMAIL */}
          <a
            href={`mailto:${DATA.profile.email}`}
            className="group p-8 bg-slate-900 border border-white/5 rounded-3xl hover:bg-blue-600 transition-all"
          >
            <Mail className="mx-auto mb-4 text-blue-500 group-hover:text-white" size={32} />
            <div className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Email</div>
            <div className="text-slate-500 group-hover:text-white/80 text-xs">
              {DATA.profile.email}
            </div>
          </a>

          {/* PHONE */}
          <a
            href={`tel:${DATA.profile.phone}`}
            className="group p-8 bg-slate-900 border border-white/5 rounded-3xl hover:bg-blue-600 transition-all"
          >
            <Phone className="mx-auto mb-4 text-blue-500 group-hover:text-white" size={32} />
            <div className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Call</div>
            <div className="text-slate-500 group-hover:text-white/80 text-xs">
              {DATA.profile.phone}
            </div>
          </a>

          {/* LINKEDIN */}
          <a
            href={DATA.profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group p-8 bg-slate-900 border border-white/5 rounded-3xl hover:bg-blue-600 transition-all"
          >
            <Linkedin className="mx-auto mb-4 text-blue-500 group-hover:text-white" size={32} />
            <div className="text-white font-bold text-sm mb-1 uppercase tracking-widest">LinkedIn</div>
            <div className="text-slate-500 group-hover:text-white/80 text-xs">
              /salam-kling-25066a283
            </div>
          </a>

          {/* FACEBOOK */}
          <a
            href={DATA.profile.facebook}
            target="_blank"
            rel="noreferrer"
            className="group p-8 bg-slate-900 border border-white/5 rounded-3xl hover:bg-blue-600 transition-all"
          >
            <Facebook className="mx-auto mb-4 text-blue-500 group-hover:text-white" size={32} />
            <div className="text-white font-bold text-sm mb-1 uppercase tracking-widest">Facebook</div>
            <div className="text-slate-500 group-hover:text-white/80 text-xs">
              /rimuruxsaga
            </div>
          </a>

        </div>

        <address className="not-italic mt-16 text-slate-600 uppercase tracking-[0.5em] text-[10px] font-black">
          <MapPin size={12} className="inline mr-2" /> {DATA.profile.location} • Available Globally
        </address>
      </motion.div>
    </section>
  );
}
