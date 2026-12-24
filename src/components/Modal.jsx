import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import Button from "./Button";
import Stars from "./Stars";
import { useCart } from "../context/contexts";
import { useSelected } from "../context/contexts";
import useFocusTrap from "../hooks/useFocusTrap";
import { getProductQuantityLimit } from "../config";

const ModalImage = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <span
      className={`${className} skeleton-image${loaded ? "" : " is-loading"}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </span>
  );
};

const Modal = () => {
  const [count, setCount] = useState(1);
  const modalRef = useRef(null);
  const {
    addToCart,
    cart,
    selectedColor,
    setSelectedColor,
    selectedSize,
    setSelectedSize,
  } = useCart();
  const { selectedProduct, closeModal } = useSelected();
  const product = selectedProduct;
  useFocusTrap(Boolean(product), modalRef, closeModal);
  const quantityInCart = cart
    .filter((item) => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);
  const remainingQuantity = Math.max(
    0,
    getProductQuantityLimit(product) - quantityInCart,
  );
  const selectedCount = Math.min(count, remainingQuantity);

  const allAvailableColors = product.availableColors;
  const allAvailableSizes =
    product.availableColors.find((c) => c.colorName === selectedColor)
      ?.sizeRange || [];

  const handleAddToCart = () => {
    if (selectedCount === 0) return;
    addToCart(selectedCount);
    setCount(1);
  };

  const handleColorChange = (colorName) => {
    const nextColor = product.availableColors.find(
      (color) => color.colorName === colorName,
    );

    setSelectedColor(colorName);
    setSelectedSize(nextColor?.sizeRange?.[0]);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      className="modal-overlay"
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={product?.productTitle || "Product details"}
      onClick={closeModal}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button
        className="close-btn"
        type="button"
        onClick={closeModal}
        aria-label="Close product details"
      >
        ×
      </button>
      <motion.div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, rotateX: -90 }}
        animate={{ opacity: 1, rotateX: 0 }}
        exit={{ opacity: 0, rotateX: 90 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ transformPerspective: 1000 }}
      >
        <div className="modal-body">
          <div className="product-display">
            <ModalImage
              key={`${product.id}-${selectedColor}`}
              className="product-display-image"
              src={
                product.availableColors.find(
                  (c) => c.colorName === selectedColor,
                )?.colorImg
              }
              alt={`${product.shortTitle}, ${selectedColor}`}
            />
          </div>
          <div className="product-details">
            <h3 className="product-title desktop-title">
              {product.productTitle}
            </h3>
            <h3 className="product-title phone-title">{product.shortTitle}</h3>
            <p className="product-description desktop-description">
              {product.shortDescription}
            </p>
            <p className="product-description phone-description">
              {product.productTitle}
            </p>
            <p className="product-reviews">
              {product.performanceAndPricing.rating}
              <span className="rating">
                <Stars rating={product.performanceAndPricing.rating} />
              </span>
              {`(${product.performanceAndPricing.reviewCount} reviews)`}
            </p>
            <p className="product-price">
              <span>₦</span>
              {product.performanceAndPricing.price}
            </p>
            <div className="product-color-display-cnt">
              <span className="span-header">Colour:</span>
              <div className="product-color-display">
                {allAvailableColors.map((color, index) => (
                  <span
                    key={index}
                    aria-pressed={selectedColor === color.colorName}
                    className={`color-box ${selectedColor === color.colorName ? "selected-color" : ""}`}
                    onClick={() => handleColorChange(color.colorName)}
                  >
                    <ModalImage
                      key={color.colorImg}
                      className="color-image-cnt"
                      src={color.colorImg}
                      alt={color.colorName}
                    />
                    <span>{color.colorName}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="product-quantity">
              <span className="span-header">Qty:</span>
              <div className="qty-div">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${product.shortTitle}`}
                  disabled={count <= 1}
                  onClick={() =>
                    setCount((prevCount) =>
                      prevCount > 1 ? prevCount - 1 : prevCount,
                    )
                  }
                >
                  -
                </button>
                <output
                  className="qty-value"
                  aria-label={`${selectedCount} selected`}
                >
                  {selectedCount}
                </output>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${product.shortTitle}`}
                  disabled={selectedCount >= remainingQuantity}
                  onClick={() =>
                    setCount((prevCount) =>
                      Math.min(prevCount + 1, remainingQuantity),
                    )
                  }
                >
                  +
                </button>
              </div>
            </div>
            <div className="sizes">
              <span className="span-header">Size:</span>
              <div className="sizes-div">
                {allAvailableSizes.map((size, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-pressed={selectedSize === size}
                    className={`size-option ${selectedSize === size ? "selected-size" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    <span>{size}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Button
          width="100%"
          height="44px"
          fontSize="16px"
          title={
            selectedSize && selectedColor
              ? "Add to Cart"
              : "Please select a size and color!"
          }
          className="modal-btn"
          disabled={remainingQuantity === 0}
          onClick={() => {
            if (selectedSize && selectedColor) {
              handleAddToCart();
            }
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default Modal;
