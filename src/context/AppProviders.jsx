import { ScrollProvider } from "./ScrollContext";
import { ThemeProvider } from "./ThemeContext";
import { SelectedProvider } from "./SelectedContext";
import { CartProvider } from "./CartContext";
import { DiscountProvider } from "./DiscountContext";
import { CheckoutProvider } from "./CheckoutContext";

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <SelectedProvider>
        <CartProvider>
          <ScrollProvider>
            <DiscountProvider>
              <CheckoutProvider>{children}</CheckoutProvider>
            </DiscountProvider>
          </ScrollProvider>
        </CartProvider>
      </SelectedProvider>
    </ThemeProvider>
  );
}
