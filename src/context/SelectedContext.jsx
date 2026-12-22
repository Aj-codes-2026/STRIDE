import { useCallback, useMemo, useState } from "react";
import { SelectedContext } from "./contexts";

export const SelectedProvider = ({ children }) => {
  const [selectedProduct, setSelectedProduct] = useState();
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback((product) => {
    setSelectedProduct(product);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({
      selectedProduct,
      setSelectedProduct,
      isOpen,
      openModal,
      closeModal,
    }),
    [selectedProduct, isOpen, openModal, closeModal],
  );

  return (
    <SelectedContext.Provider value={value}>
      {children}
    </SelectedContext.Provider>
  );
};
