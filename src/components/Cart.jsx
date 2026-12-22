import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import Button from "./Button";
import { useDiscount } from "../context/contexts";
import { useCart } from "../context/contexts";
import { useCheckout } from "../context/contexts";
import { useTheme } from "../context/contexts";
import { useSelected } from "../context/contexts";
import useFocusTrap from "../hooks/useFocusTrap";
import { productCatalog } from "../data/productsData";
import { allIcons } from "../assets/assets";
import { getProductQuantityLimit } from "../config";
import { TAX_RATE, DISCOUNT_RATE, PROMO_CODE } from "../config";

const Cart = () => {
  const [discount, setDiscount] = useState("");
  const [isErrorShown, setIsErrorShown] = useState(false);
  const [isDiscountValid, setIsDiscountValid] = useState(false);
  const {
    cart,
    setCart,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
    showToast,
    totalItems,
  } = useCart();
  const { openCheckout } = useCheckout();
  const { discountApplied, setDiscountApplied } = useDiscount();
  const { darkMode } = useTheme();
  const { openModal } = useSelected();
  const cartRef = useRef(null);
  const successTimerRef = useRef(null);
  const errorTimerRef = useRef(null);
  const closeCart = useCallback(() => setIsCartOpen(false), [setIsCartOpen]);
  useFocusTrap(isCartOpen, cartRef, closeCart);
  const subtotal = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);
  const taxPrice = cart.length === 0 ? 0 : subtotal * TAX_RATE;
  const total = subtotal === 0 ? 0 : subtotal + taxPrice;
  const discountAmount = total * DISCOUNT_RATE;
  const discountTotal = total - discountAmount;

  const openCartProduct = (productId) => {
    const product = productCatalog.find(
      (catalogItem) => catalogItem.id === productId,
    );
    if (!product) return;

    setIsCartOpen(false);
    openModal(product);
  };

  const handleDiscount = (code) => {
    const valid = code?.trim().toUpperCase() === PROMO_CODE;
    setDiscount("");
    if (valid) {
      setDiscountApplied(true);
      setIsDiscountValid(true);
      clearTimeout(successTimerRef.current);
      successTimerRef.current = setTimeout(
        () => setIsDiscountValid(false),
        3000,
      );
    } else {
      setIsErrorShown(true);
      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => setIsErrorShown(false), 3000);
    }
  };

  const canIncreaseQuantity = (item) => {
    const product = productCatalog.find(
      (catalogItem) => catalogItem.id === item.productId,
    );
    const quantityInCart = cart
      .filter((cartItem) => cartItem.productId === item.productId)
      .reduce((sum, cartItem) => sum + cartItem.quantity, 0);

    return quantityInCart < getProductQuantityLimit(product);
  };

  const changeQuantity = (item, delta) => {
    if (delta > 0 && !canIncreaseQuantity(item)) return;

    const product = productCatalog.find(
      (catalogItem) => catalogItem.id === item.productId,
    );

    setCart((current) => {
      const quantityInCart = current
        .filter((cartItem) => cartItem.productId === item.productId)
        .reduce((sum, cartItem) => sum + cartItem.quantity, 0);

      if (delta > 0 && quantityInCart >= getProductQuantityLimit(product)) {
        return current;
      }

      return current.map((cartItem) =>
        cartItem.productId === item.productId &&
        cartItem.color === item.color &&
        cartItem.size === item.size
          ? { ...cartItem, quantity: Math.max(1, cartItem.quantity + delta) }
          : cartItem,
      );
    });
    showToast("updated");
  };

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isCartOpen]);

  useEffect(() => {
    if (cart.length === 0) setDiscountApplied(false);
  }, [cart.length, setDiscountApplied]);

  useEffect(() => {
    return () => {
      clearTimeout(successTimerRef.current);
      clearTimeout(errorTimerRef.current);
    };
  }, []);

  return (
    <aside
      id="shopping-cart"
      className={`cart-div ${isCartOpen ? "cart-visible" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      aria-hidden={!isCartOpen}
      ref={cartRef}
      inert={!isCartOpen}
    >
      <div className="cart-header">
        <div>
          <h2 id="cart-title">Shopping Cart</h2>
        </div>
        <span className="cart-count">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>
      </div>
      <section className="cart">
        <section className="products">
          <div className="cart-items">
            <div className="products-heading">
              <h3>Products</h3>

              <h3>Quantity</h3>

              <h3>Total</h3>

              <h3>Remove</h3>
            </div>

            <AnimatePresence>
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <img
                    src={
                      darkMode
                        ? allIcons.emptyCartIconBlack
                        : allIcons.emptyCartIconWhite
                    }
                    alt="empty cart"
                  />
                  <p>Your cart is waiting for a great pair.</p>
                  <Button
                    width="180px"
                    height="38px"
                    title="Continue Shopping"
                    fontSize="14px"
                    className="continue-shopping"
                    onClick={() => {
                      setIsCartOpen(false);
                      document
                        .getElementById("shop")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  />
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    className="cart-item"
                    key={`${item.productId}-${item.color}-${item.size}`}
                    layout
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="product">
                      <button
                        className="cart-product-image-button"
                        type="button"
                        aria-label={`View ${item.name}`}
                        onClick={() => openCartProduct(item.productId)}
                      >
                        <img src={item.img} alt={item.name} />
                      </button>
                      <div className="product-info">
                        <h4>{item.name}</h4>
                        <p>
                          Colour: {item.color} &nbsp;|&nbsp; Size: {item.size}
                        </p>
                      </div>
                    </div>

                    <div className="qty-div">
                      <button
                        className="qty-button"
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        disabled={item.quantity <= 1}
                        onClick={() => changeQuantity(item, -1)}
                      >
                        -
                      </button>
                      <output
                        className="qty-value"
                        aria-label={`${item.quantity} in cart`}
                      >
                        {item.quantity}
                      </output>
                      <button
                        className="qty-button"
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        disabled={!canIncreaseQuantity(item)}
                        onClick={() => changeQuantity(item, 1)}
                      >
                        +
                      </button>
                    </div>

                    <p className="t-price">
                      ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                    </p>

                    <button
                      type="button"
                      className="delete"
                      aria-label={`Remove ${item.name}`}
                      onClick={() =>
                        removeFromCart(item.productId, item.color, item.size)
                      }
                    >
                      <img
                        src={
                          darkMode
                            ? allIcons.trashcanWhite
                            : allIcons.trashcanBlack
                        }
                        alt=""
                      />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {cart.length > 0 && (
            <Button
              width="100%"
              height="40px"
              title="Continue Shopping"
              fontSize="16px"
              className="continue-shopping"
              onClick={() => {
                setIsCartOpen(false);
                document
                  .getElementById("shop")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          )}
        </section>

        <aside className="summary">
          <h2 className="summary-title">Order Summary</h2>

          <div className="discount">
            <label className="sr-only" htmlFor="discount">
              Discount code
            </label>
            <input
              id="discount"
              type="text"
              placeholder="Discount code"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              disabled={cart.length === 0}
            />

            <Button
              width="56px"
              height="27px"
              title="Apply"
              fontSize="9px"
              className="btn-two"
              onClick={() => handleDiscount(discount)}
            />
          </div>

          {isErrorShown && (
            <p className="discount-error">
              Please enter a valid discount number!
            </p>
          )}

          {isDiscountValid && (
            <p className="discount-success">Discount applied successfully!</p>
          )}

          <hr />

          <div className="calculations">
            <div className="calculation">
              <span>SubTotal</span>
              <strong>₦{subtotal.toLocaleString()}</strong>
            </div>

            <div className="calculation">
              <span>Tax</span>
              <strong>₦{taxPrice.toLocaleString()}</strong>
            </div>

            {discountApplied ? (
              <div className="calculation">
                <span>Discount</span>
                <strong>-₦{discountAmount.toLocaleString()}</strong>
              </div>
            ) : null}

            <hr />

            <div className="total">
              <span>Total</span>
              <strong>
                ₦
                {discountApplied
                  ? discountTotal.toLocaleString()
                  : total.toLocaleString()}
              </strong>
            </div>
            <p className="shipping-note">Shipping calculated at checkout</p>
          </div>

          <Button
            width="100%"
            height="57px"
            title="Checkout Now"
            fontSize="18px"
            className="checkout"
            disabled={cart.length === 0}
            onClick={() => {
              setIsCartOpen(false);
              openCheckout();
            }}
          />
        </aside>
      </section>
    </aside>
  );
};

export default Cart;
