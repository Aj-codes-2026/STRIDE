import { useCallback, useEffect, useMemo } from "react";
import { ThemeContext } from "./contexts";
import useLocalStorage from "../hooks/useLocalStorage";

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  useEffect(() => {
    document.body.classList.toggle("darkmode", darkMode);
  }, [darkMode]);

  const toggleDarkMode = useCallback(
    () => setDarkMode((prev) => !prev),
    [setDarkMode],
  );

  const value = useMemo(
    () => ({ darkMode, toggleDarkMode }),
    [darkMode, toggleDarkMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
