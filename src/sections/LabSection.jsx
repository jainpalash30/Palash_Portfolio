import SectionTitle from "../components/common/SectionTitle";
import BuildSimulator from "../components/lab/BuildSimulator";
import TerminalMe from "../components/lab/TerminalMe";

export default function LabSection() {
  return (
    <section id="lab" className="scroll-mt-28 py-14 sm:py-20">
      <SectionTitle
        eyebrow="Fun Lab"
        title="Build simulator + terminal explorer."
        subtitle="Lightweight interactive modules that reflect real product decision-making."
      />
      <div className="space-y-8">
        <BuildSimulator />
        <TerminalMe />
      </div>
    </section>
  );
}
