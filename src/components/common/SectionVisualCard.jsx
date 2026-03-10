import { AnimatePresence, motion } from "framer-motion";
import { sectionVisuals } from "../../data/content";

const fallback = sectionVisuals.home;

export default function SectionVisualCard({ activeId, compact = false }) {
  const visual =
    sectionVisuals[activeId] ||
    (activeId === "games" || activeId === "lab" ? sectionVisuals.skills : fallback);

  return (
    <div
      className={`overflow-hidden rounded-[1.8rem] border border-stroke bg-card shadow-glow ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeId}-${visual.title}`}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[1.4rem] border border-stroke bg-bgSoft"
        >
          <img
            src={visual.image}
            alt={visual.title}
            loading="lazy"
            className={`w-full object-cover ${compact ? "h-44" : "h-56 sm:h-80"}`}
          />
          <div className="absolute inset-x-3 bottom-3 rounded-xl border border-stroke bg-bg/85 p-3 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Active Section</p>
            <p className="text-base font-semibold text-textMain sm:text-lg">{visual.title}</p>
            <p className="text-xs text-textSub sm:text-sm">{visual.subtitle}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
