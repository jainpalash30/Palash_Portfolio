import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import { experienceCards } from "../data/content";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28 py-14 sm:py-20">
      <SectionTitle
        eyebrow="About"
        title="From ideas to polished digital products."
        subtitle="I focus on practical web products with strong UI foundations and maintainable backend integrations."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {experienceCards.map((card) => (
          <motion.article
            whileHover={{ y: -5 }}
            key={card.company}
            className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-6"
          >
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Experience</p>
            <h3 className="font-heading text-2xl font-semibold text-textMain sm:text-3xl">{card.role}</h3>
            <p className="mt-2 text-base text-textSub sm:text-lg">
              {card.company} | {card.timeline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-textSub sm:text-lg">{card.description}</p>
          </motion.article>
        ))}
        <motion.article whileHover={{ y: -5 }} className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-6">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Achievements</p>
          <p className="text-base leading-relaxed text-textSub sm:text-lg">
            Delivered production features, improved API performance, and drove UI quality across live products with tight release timelines.
          </p>
        </motion.article>
        <motion.article whileHover={{ y: -5 }} className="rounded-3xl border border-stroke bg-card/80 p-5 sm:p-6">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Education & Leadership</p>
          <p className="text-base leading-relaxed text-textSub sm:text-lg">
            Computer Science graduate with active leadership in technical communities, hackathons, and collaborative product building.
          </p>
        </motion.article>
      </div>
    </section>
  );
}
