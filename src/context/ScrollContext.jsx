import { useCallback, useMemo, useRef } from "react";
import { ScrollContext } from "./contexts";

export const ScrollProvider = ({ children }) => {
  const sections = useRef({});

  const register = useCallback(
    (name) => (el) => {
      sections.current[name] = el;
    },
    [],
  );

  const scrollTo = useCallback((name) => {
    sections.current[name]?.scrollIntoView({
      behavior: "smooth",
      block:
        sections.current[name] === sections.current["gallery"]
          ? "center"
          : "start",
    });
  }, []);

  const value = useMemo(() => ({ register, scrollTo }), [register, scrollTo]);

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  );
};
