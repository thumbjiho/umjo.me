import { createContext, useContext, useState, useEffect, useRef } from "react";

const ThemeContext = createContext();

function getInitialTheme() {
  // SourDonut 은 어두운 테마가 기본이다. 고른 적이 있으면 그것을 따른다
  return localStorage.getItem("theme") || "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const transitionTimer = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    // SourDonut 토큰은 data-theme="light" 로 밝은 값이 된다. Tailwind 의 dark: 는 .dark 클래스를 본다
    root.classList.toggle("dark", theme === "dark");
    if (theme === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(
    () => () => window.clearTimeout(transitionTimer.current),
    [],
  );

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add("theme-transition");

    window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 400);

    setTheme((t) => (t === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
