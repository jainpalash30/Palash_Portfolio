import { Github, Linkedin, Menu } from "lucide-react";
import { socialLinks } from "../../data/content";

export default function TopNav({ sections, activeId, onJump, onToggleMobile }) {
  return (
    <header className="sticky top-0 z-40 border-b border-stroke/60 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-[min(1300px,94vw)] items-center justify-between rounded-b-3xl border border-stroke/70 bg-bgSoft/75 px-4 sm:h-20 sm:px-6">
        <button className="text-left" onClick={() => onJump("home")}>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Portfolio</p>
          <p className="font-heading text-xl font-semibold text-textMain sm:text-2xl">Palash Jain</p>
        </button>

        <nav className="hidden items-center gap-6 lg:flex">
          {sections.map((section) => (
            <button
              key={section.id}
              className={`text-base font-medium transition ${
                activeId === section.id ? "text-accent" : "text-textSub hover:text-textMain"
              }`}
              onClick={() => onJump(section.id)}
            >
              {section.label}
            </button>
          ))}
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-textSub hover:text-textMain"
          >
            <Github size={22} />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-textSub hover:text-textMain"
          >
            <Linkedin size={22} />
          </a>
        </nav>

        <button
          onClick={onToggleMobile}
          className="rounded-lg border border-stroke px-3 py-2 text-textMain lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
