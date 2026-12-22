import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { CartContext } from "./contexts";
import useLocalStorage from "../hooks/useLocalStorage";
import { useSelected } from "./contexts";
import { getProductQuantityLimit } from "../config";

export const CartProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { selectedProduct } = useSelected();
  const product = selectedProduct;
  const [cart, setCart] = useLocalStorage("cart-v2", []);
  const [toastType, setToastType] = useState(null);
  const toastTimerRef = useRef(null);
  const pendingToastRef = useRef(null);
  const [selectedColor, setSelectedColor] = useState(
    selectedProduct?.availableColors?.[0]?.colorName ?? "",
  );
  const [selectedSize, setSelectedSize] = useState(
    selectedProduct?.availableColors?.[0]?.sizeRange?.[0] ?? "",
  );

  const [trackedProduct, setTrackedProduct] = useState(selectedProduct);

  if (selectedProduct !== trackedProduct) {
    setTrackedProduct(selectedProduct);
    const defaultColor = selectedProduct?.availableColors?.[0];
    setSelectedColor(defaultColor?.colorName ?? "");
    setSelectedSize(defaultColor?.sizeRange?.[0] ?? "");
  }
  const showToast = useCallback((type) => {
    setToastType(type);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastType(null), 2000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const addToCart = useCallback(
    (count = 1) => {
      if (!product || !selectedColor || !selectedSize) return;

      const requestedCount = Math.max(0, Math.floor(Number(count) || 0));
      const productId = product.id;
      const color = selectedColor;
      const size = selectedSize;
      const line = {
        productId,
        color,
        size,
        name: product.shortTitle,
        img: product.availableColors.find((c) => c.colorName === color)
          ?.colorImg,
        price: Number(product.performanceAndPricing.price.replace(/,/g, "")),
      };

      setCart((prev) => {
        const quantityInCart = prev
          .filter((item) => item.productId === productId)
          .reduce((sum, item) => sum + item.quantity, 0);
        const quantityToAdd = Math.min(
          requestedCount,
          Math.max(0, getProductQuantityLimit(product) - quantityInCart),
        );

        if (quantityToAdd === 0) return prev;

        const index = prev.findIndex(
          (item) =>
            item.productId === productId &&
            item.color === color &&
            item.size === size,
        );

        if (index === -1) {
          pendingToastRef.current = "added";
          return [...prev, { ...line, quantity: quantityToAdd }];
        }

        pendingToastRef.current = "updated";
        return prev.map((item, i) =>
          i === index
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item,
        );
      });
    },
    [product, selectedColor, selectedSize, setCart],
  );
  const removeFromCart = useCallback(
    (productId, color, size) => {
      setCart((prev) =>
        prev.filter(
          (item) =>
            !(
              item.productId === productId &&
              item.color === color &&
              item.size === size
            ),
        ),
      );
      showToast("removed");
    },
    [setCart, showToast],
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  useEffect(() => {
    if (pendingToastRef.current) {
      showToast(pendingToastRef.current);
      pendingToastRef.current = null;
    }
  }, [cart, showToast]);

  const value = useMemo(
    () => ({
      cart,
      setCart,
      addToCart,
      showToast,
      toastType,
      selectedColor,
      setSelectedColor,
      selectedSize,
      setSelectedSize,
      removeFromCart,
      isCartOpen,
      setIsCartOpen,
      totalItems,
    }),
    [
      cart,
      setCart,
      addToCart,
      showToast,
      toastType,
      selectedColor,
      selectedSize,
      removeFromCart,
      isCartOpen,
      totalItems,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
