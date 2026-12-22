import { useCallback, useState } from "react";
import { CheckoutContext } from "./contexts";

export const CheckoutProvider = ({ children }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const openCheckout = useCallback(() => setIsCheckoutOpen(true), []);
  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  return (
    <CheckoutContext.Provider
      value={{ isCheckoutOpen, openCheckout, closeCheckout }}
    >
      {children}
    </CheckoutContext.Provider>
  );
};
