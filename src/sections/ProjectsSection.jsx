import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";
import VirtualizedProjectList from "../components/projects/VirtualizedProjectList";
import { projectList } from "../data/content";

export default function ProjectsSection() {
  const [active, setActive] = useState(projectList[0]);
  const projectTabs = useMemo(() => projectList.slice(0, 5), []);

  return (
    <section id="projects" className="scroll-mt-28 py-14 sm:py-20">
      <SectionTitle
        eyebrow="Projects"
        title="Interactive project spotlight."
        subtitle="Responsive and optimized project exploration with virtualization for smooth rendering."
      />
      <div className="mb-5 flex flex-wrap gap-3">
        {projectTabs.map((project) => (
          <button
            key={project.name}
            onClick={() => setActive(project)}
            className={`rounded-full border px-4 py-2 text-sm transition sm:px-5 sm:text-base ${
              active.name === project.name
                ? "border-accent bg-accent/15 text-accent"
                : "border-stroke text-textMain hover:border-accent/40"
            }`}
          >
            {project.name}
          </button>
        ))}
      </div>

      <motion.div whileHover={{ y: -4 }} className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-7">
        <p className="mb-3 inline-block rounded-full border border-accent/45 bg-accent/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-accent sm:text-sm">
          Featured Case Study
        </p>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0">
            <h3 className="font-heading text-3xl text-textMain sm:text-5xl">{active.name}</h3>
            <p className="mt-3 text-base text-textSub sm:text-xl">{active.summary}</p>
            <p className="mt-4 text-sm text-textSub sm:text-base">{active.longDescription}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {active.stack.map((item) => (
                <span key={item} className="rounded-full border border-stroke px-3 py-1 text-xs text-textSub sm:text-sm">
                  {item}
                </span>
              ))}
            </div>
            <a
              href={active.link}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive mt-5 inline-flex items-center gap-2 rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-[rgb(var(--bg))] hover:-translate-y-0.5 hover:bg-accentStrong sm:px-6 sm:text-base"
            >
              Open Repository <ExternalLink size={18} />
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-stroke bg-bg/40">
            <img
              src={active.image}
              alt={`${active.name} preview`}
              loading="lazy"
              className="h-full min-h-52 w-full object-cover object-center"
            />
          </div>
        </div>
      </motion.div>

      <div className="mt-6">
        <VirtualizedProjectList
          projects={projectList}
          activeName={active.name}
          onSelect={setActive}
        />
      </div>
    </section>
  );
}
