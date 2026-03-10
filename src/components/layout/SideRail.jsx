export default function SideRail({ sections, activeId, onJump, mobileOpen }) {
  return (
    <aside
      className={`fixed left-3 top-24 z-30 w-36 rounded-3xl border border-stroke bg-bgSoft/95 p-4 shadow-glow transition md:left-6 md:top-40 md:w-40 xl:w-44 ${
        mobileOpen ? "translate-x-0" : "-translate-x-[130%] xl:translate-x-0"
      }`}
    >
      <ul className="space-y-5">
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <button
                onClick={() => onJump(section.id)}
                className="flex items-center gap-3 text-left"
              >
                <span
                  className={`h-4 w-4 rounded-full border ${
                    active ? "border-accent bg-accent/20" : "border-stroke"
                  }`}
                />
                <span
                  className={`text-sm uppercase tracking-[0.2em] ${
                    active ? "text-accent" : "text-textSub"
                  }`}
                >
                  {section.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
