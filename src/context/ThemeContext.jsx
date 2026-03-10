import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { themes } from "../data/content";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState("Ocean");

  const theme = useMemo(
    () => themes.find((item) => item.name === themeName) || themes[0],
    [themeName]
  );

  useEffect(() => {
    const root = document.documentElement;
    const entries = Object.entries({
      "--accent": theme.accent,
      "--accent-strong": theme.accentStrong,
      "--accent-soft": theme.accentSoft,
      "--bg": theme.bg,
      "--bg-soft": theme.bgSoft,
      "--card": theme.card,
      "--card-soft": theme.cardSoft,
      "--stroke": theme.stroke,
      "--text-main": theme.textMain,
      "--text-sub": theme.textSub,
      "--shadow": theme.shadow,
      "--gradient-a": theme.gradientA,
      "--gradient-b": theme.gradientB,
      "--gradient-c": theme.gradientC,
      "--scrollbar-thumb": theme.scrollbarThumb
    });

    entries.forEach(([key, value]) => root.style.setProperty(key, value));
  }, [theme]);

  const value = useMemo(() => ({ theme, themes, themeName, setThemeName }), [theme, themeName]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
