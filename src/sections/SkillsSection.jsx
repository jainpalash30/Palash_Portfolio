import { motion } from "framer-motion";
import { Code2, Database, Wrench } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";
import { skillsColumns } from "../data/content";

const icons = [Code2, Database, Wrench];

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-28 py-14 sm:py-20">
      <SectionTitle
        eyebrow="Capabilities"
        title="Technical toolkit for modern web products."
        subtitle="A practical stack tuned for shipping fast and scaling with confidence."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {skillsColumns.map((column, idx) => {
          const Icon = icons[idx];
          return (
            <motion.article
              whileHover={{ y: -5 }}
              key={column.title}
              className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-6"
            >
              <h3 className="mb-5 flex items-center gap-2 font-heading text-2xl text-textMain sm:text-3xl">
                <Icon className="text-accent" /> {column.title}
              </h3>
              <div className="space-y-2">
                {column.items.map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-stroke bg-bg/45 px-4 py-3 text-sm text-textSub sm:text-base"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
