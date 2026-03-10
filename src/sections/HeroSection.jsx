import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import SectionVisualCard from "../components/common/SectionVisualCard";
import SectionTitle from "../components/common/SectionTitle";
import { heroStats, socialLinks } from "../data/content";

export default function HeroSection({ activeId }) {
  const localTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <section id="home" className="scroll-mt-28 py-10 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-accent sm:px-5 sm:text-sm">
            Software Developer
          </span>
          <SectionTitle
            title="Beautiful interfaces, strong engineering, and memorable user experiences."
            subtitle="I build modern products with React and JavaScript, balancing visual quality with clean, maintainable code."
          />
          <div className="mb-5 rounded-xl border border-stroke bg-card/80 px-4 py-3 text-sm text-textSub sm:px-5 sm:text-base">
            Local time: <span className="text-accent">{localTime}</span> | Open to impactful opportunities
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="interactive flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] hover:-translate-y-0.5 hover:bg-accentStrong sm:px-6 sm:text-base">
              View Projects <ArrowRight size={18} />
            </button>
            <button className="interactive rounded-2xl border border-stroke px-5 py-3 text-sm text-textMain hover:-translate-y-0.5 sm:px-6 sm:text-base">
              Let's Connect
            </button>
            <a
              href="/Palash_update.pdf"
              download="Palash_update.pdf"
              className="interactive flex items-center gap-2 rounded-2xl border border-accent/50 bg-accent/10 px-5 py-3 text-sm font-semibold text-accent hover:-translate-y-1 hover:shadow-glow sm:px-6 sm:text-base"
            >
              Download Resume <Download size={17} />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive rounded-full border border-stroke p-3 text-textMain hover:-translate-y-0.5 hover:border-accent/40"
            >
              <Github />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive rounded-full border border-stroke p-3 text-textMain hover:-translate-y-0.5 hover:border-accent/40"
            >
              <Linkedin />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <motion.div whileHover={{ y: -6 }}>
            <SectionVisualCard activeId={activeId} />
          </motion.div>
          <div className="grid gap-3 md:grid-cols-2">
            {heroStats.map((item) => (
              <motion.div
                whileHover={{ y: -4 }}
                key={item.title}
                className="rounded-xl border border-stroke bg-cardSoft p-4"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-textSub sm:text-sm">{item.title}</p>
                <p className="text-base text-textMain sm:text-lg">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
