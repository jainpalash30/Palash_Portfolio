import { useState } from "react";
import { commandMap } from "../../data/content";

const shortcuts = ["help", "about", "skills", "projects", "contact", "stack"];

export default function TerminalMe() {
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([
    "Available commands: help, about, skills, projects, contact, stack, clear"
  ]);

  const runCommand = (commandRaw) => {
    const command = commandRaw.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      return;
    }
    const output = commandMap[command] || `Unknown command "${command}". Try "help".`;
    setHistory((prev) => [...prev, `> ${command}`, output]);
  };

  const submit = (event) => {
    event.preventDefault();
    runCommand(value);
    setValue("");
  };

  return (
    <div className="rounded-3xl border border-stroke bg-bg/90 p-4 sm:p-5">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-300" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <p className="ml-4 text-sm uppercase tracking-[0.25em] text-textSub">Terminal</p>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {shortcuts.map((item) => (
          <button
            key={item}
            onClick={() => runCommand(item)}
            className="rounded-lg border border-stroke px-3 py-1 text-sm uppercase tracking-[0.1em] text-textMain"
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mb-4 max-h-56 overflow-auto rounded-xl border border-stroke bg-black/15 p-3 font-mono text-sm text-textSub sm:text-base">
        {history.length ? (
          history.map((line, idx) => (
            <p key={`${line}-${idx}`} className={line.startsWith(">") ? "text-accent" : ""}>
              {line}
            </p>
          ))
        ) : (
          <p className="text-textSub/70">Terminal cleared. Type a command.</p>
        )}
      </div>
      <form onSubmit={submit} className="font-mono text-sm sm:text-base">
        <label className="flex items-center gap-2 overflow-hidden">
          <span className="text-accent">palash@portfolio:~$</span>
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="w-full border-none bg-transparent text-textMain outline-none"
            placeholder="Type a command..."
          />
        </label>
      </form>
    </div>
  );
}
