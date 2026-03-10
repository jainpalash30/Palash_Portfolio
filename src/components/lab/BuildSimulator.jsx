import { useMemo, useState } from "react";

const presets = [
  [7, 4, 8, 6],
  [9, 8, 4, 7],
  [5, 7, 9, 5],
  [4, 9, 3, 8]
];

const pickStack = (speed, scale, ux, deadline) => {
  const rapid = speed + deadline + (10 - scale);
  const scaleReady = scale + deadline + Math.floor((10 - ux) / 2);
  const balanced = ux + speed + Math.floor(scale / 2);

  if (rapid > scaleReady && rapid > balanced) {
    return { name: "Rapid MVP Stack", confidence: Math.min(98, rapid * 4), items: ["React", "Firebase/Supabase", "Tailwind CSS", "Serverless"] };
  }
  if (scaleReady > balanced) {
    return { name: "Scale Ready Stack", confidence: Math.min(98, scaleReady * 4), items: ["React", "Node.js", "Postgres", "Caching + Queue"] };
  }
  return { name: "Balanced Product Stack", confidence: Math.min(98, balanced * 4), items: ["React", "Node.js", "MongoDB/Postgres", "Monitoring + Analytics"] };
};

export default function BuildSimulator() {
  const [values, setValues] = useState({ speed: 7, scale: 5, ux: 8, deadline: 6 });

  const output = useMemo(
    () => pickStack(values.speed, values.scale, values.ux, values.deadline),
    [values]
  );

  const setRandom = () => {
    const random = presets[Math.floor(Math.random() * presets.length)];
    setValues({ speed: random[0], scale: random[1], ux: random[2], deadline: random[3] });
  };

  const reset = () => setValues({ speed: 7, scale: 5, ux: 8, deadline: 6 });

  const slider = (label, key) => (
    <label className="block" key={key}>
      <div className="mb-2 text-base text-textMain sm:text-lg">
        {label}: <span className="text-accent">{values[key]}/10</span>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        value={values[key]}
        onChange={(event) => setValues((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
        className="w-full accent-accent"
      />
    </label>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
      <div className="rounded-3xl border border-stroke bg-card/80 p-4 sm:p-6">
        <div className="mb-6 flex gap-3">
          <button
            onClick={setRandom}
            className="rounded-xl border border-stroke bg-bg px-4 py-2 text-sm text-textMain sm:text-base"
          >
            Random Scenario
          </button>
          <button
            onClick={reset}
            className="rounded-xl border border-stroke px-4 py-2 text-sm text-textSub sm:text-base"
          >
            Reset
          </button>
        </div>
        <div className="space-y-6">
          {slider("Speed to market", "speed")}
          {slider("Scalability requirement", "scale")}
          {slider("UX polish needed", "ux")}
          {slider("Deadline pressure", "deadline")}
        </div>
      </div>

      <div className="rounded-3xl border border-stroke bg-card/80 p-4 sm:p-6">
        <p className="text-sm uppercase tracking-[0.2em] text-textSub">Recommended Approach</p>
        <h3 className="mt-2 font-heading text-2xl text-textMain sm:text-3xl">{output.name}</h3>
        <p className="mt-3 text-base text-textSub sm:text-lg">Best fit for the current constraints.</p>
        <div className="mt-6 rounded-xl border border-stroke bg-white/5 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-textSub">Confidence</p>
          <p className="text-3xl font-semibold text-accent sm:text-4xl">{output.confidence}%</p>
        </div>
        <div className="mt-4 space-y-2">
          {output.items.map((item) => (
            <div key={item} className="rounded-xl border border-stroke px-4 py-3 text-base text-textMain sm:text-lg">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
