import { useCallback, useMemo, useRef } from "react";
import { ScrollContext } from "./contexts";
import { useCart } from "./contexts";

export const ScrollProvider = ({ children }) => {
  const sections = useRef({});
  const { isCartOpen } = useCart();

  const register = useCallback(
    (name) => (el) => {
      sections.current[name] = el;
    },
    [],
  );

  const scrollTo = useCallback(
    (name) => {
      if (isCartOpen) return;
      sections.current[name]?.scrollIntoView({
        behavior: "smooth",
        block:
          sections.current[name] === sections.current["gallery"]
            ? "center"
            : "start",
      });
    },
    [isCartOpen],
  );

  const value = useMemo(() => ({ register, scrollTo }), [register, scrollTo]);

  return (
    <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
  );
};
