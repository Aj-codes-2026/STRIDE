import { useMemo } from "react";
import { DiscountContext } from "./contexts";
import useLocalStorage from "../hooks/useLocalStorage";

export const DiscountProvider = ({ children }) => {
  const [discountApplied, setDiscountApplied] = useLocalStorage(
    "discountApplied",
    false,
  );

  const value = useMemo(
    () => ({ discountApplied, setDiscountApplied }),
    [discountApplied, setDiscountApplied],
  );

  return (
    <DiscountContext.Provider value={value}>
      {children}
    </DiscountContext.Provider>
  );
};
