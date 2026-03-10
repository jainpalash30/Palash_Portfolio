import { useEffect, useMemo, useState } from "react";
import { stackScenarios } from "../../data/content";

const options = ["Rapid MVP Stack", "Scale Ready Stack", "Balanced Product Stack"];

export default function MiniGames() {
  const [time, setTime] = useState(20);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [dot, setDot] = useState({ top: 40, left: 40 });
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stackScore, setStackScore] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const scenario = stackScenarios[scenarioIndex];
  const accuracy = attempts ? Math.round((stackScore / attempts) * 100) : 0;

  useEffect(() => {
    if (!playing) return undefined;
    if (time <= 0) {
      setPlaying(false);
      setBest((prev) => Math.max(prev, score));
      return undefined;
    }
    const timer = setTimeout(() => setTime((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [playing, score, time]);

  const moveDot = () => {
    setDot({ top: Math.random() * 80 + 5, left: Math.random() * 80 + 5 });
  };

  const startGame = () => {
    setPlaying(true);
    setTime(20);
    setScore(0);
    moveDot();
  };

  const onHit = () => {
    if (!playing) return;
    setScore((prev) => prev + 1);
    moveDot();
  };

  const answer = (option) => {
    setAttempts((prev) => prev + 1);
    if (option === scenario.answer) {
      setStackScore((prev) => prev + 1);
    }
    setScenarioIndex((prev) => (prev + 1) % stackScenarios.length);
  };

  const status = useMemo(() => {
    if (accuracy >= 80) return "Excellent product instincts.";
    if (accuracy >= 60) return "Good judgment. Keep iterating.";
    return "Try balancing speed, scale, and UX.";
  }, [accuracy]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-stroke bg-card/80 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-heading text-2xl text-textMain sm:text-3xl">Bug Smash Easy (20s)</h3>
          <button
            onClick={startGame}
            className="rounded-lg border border-stroke bg-bg px-4 py-2 text-sm text-textMain sm:text-base"
          >
            {playing ? "Restart" : "Start"}
          </button>
        </div>
        <p className="text-base text-textSub sm:text-lg">
          Time: <span className="text-accent">{time}s</span> | Score:{" "}
          <span className="text-accent">{score}</span> | Best: <span className="text-accent">{best}</span>
        </p>
        <div className="relative mt-5 h-56 rounded-2xl border border-stroke bg-bg/70">
          <button
            onClick={onHit}
            className={`absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/70 bg-accent/20 transition ${
              playing ? "animate-pulseSlow cursor-pointer" : "cursor-not-allowed opacity-40"
            }`}
            style={{ top: `${dot.top}%`, left: `${dot.left}%` }}
            aria-label="Hit target"
          />
        </div>
      </div>

      <div className="rounded-3xl border border-stroke bg-card/80 p-4 sm:p-6">
        <h3 className="font-heading text-2xl text-textMain sm:text-3xl">Stack Picker Challenge</h3>
        <div className="mt-4 rounded-xl border border-stroke bg-white/5 p-4">
          <p className="text-lg font-semibold text-textMain sm:text-xl">{scenario.prompt}</p>
          <p className="mt-1 text-sm text-textSub sm:text-base">{scenario.context}</p>
        </div>
        <div className="mt-4 space-y-2">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => answer(option)}
              className="w-full rounded-xl border border-stroke px-4 py-3 text-left text-sm text-textMain transition hover:border-accent/70 hover:bg-accent/5 sm:text-base"
            >
              {option}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-textSub sm:text-base">
          Score: <span className="text-accent">{stackScore}</span> | Accuracy:{" "}
          <span className="text-accent">{accuracy}%</span>
        </p>
        <p className="mt-1 text-sm uppercase tracking-[0.2em] text-textSub">{status}</p>
      </div>
    </div>
  );
}
