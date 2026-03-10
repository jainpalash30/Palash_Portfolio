import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

export default function AccentPanel() {
  const { themes, themeName, setThemeName } = useTheme();

  return (
    <div className="fixed right-5 top-1/2 z-20 hidden w-32 -translate-y-1/2 rounded-2xl border border-stroke bg-bgSoft/90 p-3 xl:block">
      <p className="mb-3 text-xs uppercase tracking-[0.25em] text-textSub">Theme</p>
      <div className="space-y-2">
        {themes.map((theme) => {
          const active = themeName === theme.name;
          return (
            <motion.button
              whileHover={{ y: -2 }}
              key={theme.name}
              onClick={() => setThemeName(theme.name)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm ${
                active
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-stroke text-textSub hover:border-accent/40"
              }`}
            >
              {theme.name}
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: `rgb(${theme.accent})` }}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
