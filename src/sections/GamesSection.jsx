import SectionTitle from "../components/common/SectionTitle";
import MiniGames from "../components/lab/MiniGames";

export default function GamesSection() {
  return (
    <section id="games" className="scroll-mt-28 py-14 sm:py-20">
      <SectionTitle
        eyebrow="Game Mode"
        title="Interactive challenges."
        subtitle="Playful experiences that still map to engineering and product instincts."
      />
      <MiniGames />
    </section>
  );
}
