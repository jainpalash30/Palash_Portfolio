import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import AccentPanel from "./components/common/AccentPanel";
import AnimatedSection from "./components/common/AnimatedSection";
import CustomCursor from "./components/common/CustomCursor";
import SectionVisualCard from "./components/common/SectionVisualCard";
import ScrollProgress from "./components/common/ScrollProgress";
import SideRail from "./components/layout/SideRail";
import TopNav from "./components/layout/TopNav";
import { ThemeProvider } from "./context/ThemeContext";
import { infiniteFeedSeed, sections } from "./data/content";
import useInfiniteFeed from "./hooks/useInfiniteFeed";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import GamesSection from "./sections/GamesSection";
import HeroSection from "./sections/HeroSection";
import LabSection from "./sections/LabSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";

function PortfolioApp() {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionRefs = useRef({});
  const { items, sentinelRef } = useInfiniteFeed(infiniteFeedSeed);

  const sectionMap = useMemo(
    () => ({
      home: <HeroSection activeId={activeId} />,
      about: <AboutSection />,
      skills: <SkillsSection />,
      projects: <ProjectsSection />,
      lab: <LabSection />,
      games: <GamesSection />,
      contact: <ContactSection />
    }),
    [activeId]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.2 }
    );

    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) {
        sectionRefs.current[id] = node;
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id) => {
    const node = sectionRefs.current[id];
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-bg text-textMain">
      <ScrollProgress />
      <CustomCursor />
      <TopNav
        sections={sections}
        activeId={activeId}
        onJump={jumpTo}
        onToggleMobile={() => setMobileOpen((prev) => !prev)}
      />
      <SideRail sections={sections} activeId={activeId} onJump={jumpTo} mobileOpen={mobileOpen} />
      <AccentPanel />
      <div className="fixed bottom-5 right-5 z-20 hidden w-72 2xl:block">
        <SectionVisualCard activeId={activeId} compact />
      </div>

      <motion.main
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto w-[min(1300px,94vw)] pb-20 pt-8 md:pt-10 xl:pl-20"
      >
        {sections.map((section, idx) => (
          <AnimatedSection key={section.id} index={idx}>
            <div>{sectionMap[section.id]}</div>
          </AnimatedSection>
        ))}

        <AnimatedSection index={sections.length + 1}>
          <section className="py-14 sm:py-16">
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent sm:text-sm">Infinite Scroll</p>
            <h3 className="font-heading text-[clamp(1.8rem,5vw,3.2rem)] text-textMain">
              Continuous Build Timeline
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-textSub sm:text-base md:text-lg">
              Scroll further to auto-load more portfolio highlights and build notes.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <motion.article
                  key={item.id}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-stroke bg-card/70 p-4"
                >
                  <p className="text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">{item.title}</p>
                  <p className="mt-2 text-sm text-textSub sm:text-base">{item.text}</p>
                </motion.article>
              ))}
            </div>
            <div
              ref={sentinelRef}
              className="mt-6 rounded-xl border border-dashed border-stroke p-4 text-center text-sm text-textSub sm:text-base"
            >
              Loading more as you scroll...
            </div>
          </section>
        </AnimatedSection>
      </motion.main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  );
}
