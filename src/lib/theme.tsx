import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const readInitialTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const readSavedTheme = (): string | null => {
  try {
    return localStorage.getItem("si-theme");
  } catch {
    return null;
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  // 只有用户手动切换过才写入 localStorage，否则一直跟随系统设置
  const manual = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    if (!manual.current) return;
    try {
      localStorage.setItem("si-theme", theme);
    } catch {
      // 隐私模式下写入失败时忽略，主题仍然在当前会话内生效
    }
  }, [theme]);

  // 用户没有手动选过主题时，跟随系统深浅色设置的实时变化
  useEffect(() => {
    if (readSavedTheme()) return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      setTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    manual.current = true;
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme 必须在 ThemeProvider 内部使用");
  return context;
}
