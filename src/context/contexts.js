import { createContext, useContext } from "react";

export const CartContext = createContext(null);
export const CheckoutContext = createContext(null);
export const DiscountContext = createContext(null);
export const ScrollContext = createContext(null);
export const SelectedContext = createContext(null);
export const ThemeContext = createContext(null);

export const useCart = () => useContext(CartContext);
export const useCheckout = () => useContext(CheckoutContext);
export const useDiscount = () => useContext(DiscountContext);
export const useScroll = () => useContext(ScrollContext);
export const useSelected = () => useContext(SelectedContext);
export const useTheme = () => useContext(ThemeContext);
