import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { useCart } from "../context/contexts";
import { useDiscount } from "../context/contexts";
import { useCheckout } from "../context/contexts";
import useLocalStorage from "../hooks/useLocalStorage";
import useFocusTrap from "../hooks/useFocusTrap";

const initialDraft = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Nigeria",
  sameAsBilling: true,
  billingAddress: "",
  billingCity: "",
  billingState: "",
  billingPostalCode: "",
  shippingMethod: "standard",
  termsAccepted: false,
};

const shippingOptions = [
  {
    id: "standard",
    name: "Standard delivery",
    detail: "3-5 business days",
    price: 1500,
  },
  {
    id: "express",
    name: "Express delivery",
    detail: "1-2 business days",
    price: 3500,
  },
];

const formatPrice = (price) => `₦${price.toLocaleString("en-NG")}`;
const formatCard = (value) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length >= 2
    ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
    : digits;
};
const fieldLabels = {
  email: "Email address",
  firstName: "First name",
  lastName: "Last name",
  phone: "Phone number",
  address: "Street address",
  city: "City",
  state: "State",
  postalCode: "Postal code",
  country: "Country",
  billingAddress: "Billing street address",
  billingCity: "Billing city",
  billingState: "Billing state",
  billingPostalCode: "Billing postal code",
  termsAccepted: "Terms and conditions",
  cardNumber: "Card number",
  cardName: "Name on card",
  cardExpiry: "Card expiry",
  cardCvv: "Security code",
};

const fieldLabelsForError = (key) => fieldLabels[key] || key;

const Checkout = () => {
  const { cart, setCart, totalItems } = useCart();
  const { discountApplied, setDiscountApplied } = useDiscount();
  const { closeCheckout } = useCheckout();
  const validationSummaryRef = useRef(null);
  const dialogRef = useRef(null);
  useFocusTrap(true, dialogRef, closeCheckout);
  const [draft, setDraft] = useLocalStorage("checkoutDraft", initialDraft);
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [confirmationEmail, setConfirmationEmail] = useState("");
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping =
    shippingOptions.find((option) => option.id === draft.shippingMethod)
      ?.price ?? shippingOptions[0].price;
  const tax = subtotal * 0.075;
  const discountAmount = discountApplied ? (subtotal + tax) * 0.1 : 0;
  const total = subtotal + shipping + tax - discountAmount;

  useEffect(() => {
    if (Object.keys(validationErrors).length > 0) {
      validationSummaryRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [validationErrors]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [closeCheckout]);

  const updateDraft = (event) => {
    const { name, value, type, checked } = event.target;
    setDraft((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setValidationErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const updatePhone = (event) => {
    const digits = event.target.value.replace(/\D/g, "");
    event.target.setCustomValidity(
      !digits || digits.length === 11
        ? ""
        : "Please enter an 11-digit phone number.",
    );
    updateDraft(event);
  };

  const updateCard = (event) => {
    const { name, value } = event.target;
    const formattedValue =
      name === "number"
        ? formatCard(value)
        : name === "expiry"
          ? formatExpiry(value)
          : value;
    setCard((current) => ({ ...current, [name]: formattedValue }));
    const errorKey =
      name === "number"
        ? "cardNumber"
        : name === "name"
          ? "cardName"
          : name === "expiry"
            ? "cardExpiry"
            : "cardCvv";
    setValidationErrors((current) => {
      if (!current[errorKey]) return current;
      const next = { ...current };
      delete next[errorKey];
      return next;
    });
  };

  const placeOrder = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const cardDigits = card.number.replace(/\D/g, "");
    const expiryDigits = card.expiry.replace(/\D/g, "");
    const validExpiry = /^(0[1-9]|1[0-2])\d{2}$/.test(expiryDigits);
    const validCvv = /^\d{3,4}$/.test(card.cvv);
    const errors = {};

    for (const input of form.querySelectorAll("input:not([type='radio'])")) {
      const key = input.name;
      const digits = input.value.replace(/\D/g, "");
      if (["number", "name", "expiry", "cvv"].includes(key)) continue;
      const isEmpty =
        input.type === "checkbox" ? !input.checked : !input.value.trim();
      if (isEmpty && input.required) {
        errors[key] = "Please fill out this field.";
      } else if (
        key === "email" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())
      ) {
        errors[key] = "Please enter a valid email address.";
      } else if (key === "phone" && digits.length !== 11) {
        errors[key] = "Please enter an 11-digit phone number.";
      } else if (
        (key === "postalCode" || key === "billingPostalCode") &&
        !/^\d{6}$/.test(input.value.trim())
      ) {
        errors[key] = "Please enter a valid postal code.";
      } else if (!input.validity.valid) {
        errors[key] = input.validationMessage || "Please check this field.";
      }
    }

    if (!card.number.trim()) {
      errors.cardNumber = "Please fill out this field.";
    } else if (cardDigits.length !== 16) {
      errors.cardNumber = "Please enter all 16 digits of the card number.";
    }
    if (!card.name.trim()) {
      errors.cardName = "Please fill out this field.";
    }
    if (!card.expiry.trim()) {
      errors.cardExpiry = "Please fill out this field.";
    } else if (!validExpiry) {
      errors.cardExpiry = "Please enter a valid expiry date in MM / YY format.";
    }
    if (!card.cvv.trim()) {
      errors.cardCvv = "Please fill out this field.";
    } else if (!validCvv) {
      errors.cardCvv = "Please enter a 3 or 4 digit security code.";
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});

    setCustomerName(draft.firstName);
    setConfirmationEmail(draft.email);
    setOrderNumber(`STR-${Date.now().toString().slice(-8)}`);
    setCart([]);
    setDraft(initialDraft);
    setDiscountApplied(false);
  };

  return (
    <motion.div
      className="checkout-overlay"
      onMouseDown={(event) =>
        event.target === event.currentTarget && closeCheckout()
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <motion.section
        className="checkout-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-title"
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 90 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 90 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <button
          className="checkout-close"
          type="button"
          aria-label="Close checkout"
          onClick={closeCheckout}
        >
          ×
        </button>
        {orderNumber ? (
          <div className="checkout-success">
            <span className="checkout-success-mark">✓</span>
            <p className="checkout-eyebrow">ORDER CONFIRMED</p>
            <h1 id="checkout-title">Thank you, {customerName}.</h1>
            <p>
              Your demo order is complete. No email was sent to{" "}
              {confirmationEmail}.
            </p>
            <div className="checkout-order-number">
              <span>Order number</span>
              <strong>{orderNumber}</strong>
            </div>
            <button
              className="checkout-submit"
              type="button"
              onClick={() => {
                closeCheckout();
                document
                  .getElementById("shop")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="checkout-heading">
              <p className="checkout-eyebrow">STRIDE / SECURE CHECKOUT</p>
              <h1 id="checkout-title">Complete your order</h1>
              <p>Your next great pair is almost there.</p>
            </div>
            <div className="checkout-layout">
              <form className="checkout-form" noValidate onSubmit={placeOrder}>
                {Object.keys(validationErrors).length > 0 && (
                  <div
                    ref={validationSummaryRef}
                    className="checkout-validation-summary"
                    role="alert"
                    aria-live="assertive"
                    tabIndex={-1}
                  >
                    <strong>Please correct the following fields:</strong>
                    <ul>
                      {Object.entries(validationErrors).map(
                        ([key, message]) => (
                          <li key={key}>
                            <span>{fieldLabelsForError(key)}:</span> {message}
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                )}
                <fieldset className="checkout-section">
                  <legend>
                    <span>01</span> Contact
                  </legend>
                  <label className="checkout-field checkout-field-wide">
                    Email address
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      maxLength={254}
                      value={draft.email}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    First name
                    <input
                      name="firstName"
                      autoComplete="given-name"
                      value={draft.firstName}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    Last name
                    <input
                      name="lastName"
                      autoComplete="family-name"
                      value={draft.lastName}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field checkout-field-wide">
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="[+0-9 .\-\(\)]+"
                      maxLength={24}
                      title="Enter exactly 11 digits. Common phone separators are allowed."
                      value={draft.phone}
                      onChange={updatePhone}
                      required
                    />
                  </label>
                </fieldset>

                <fieldset className="checkout-section">
                  <legend>
                    <span>02</span> Shipping address
                  </legend>
                  <label className="checkout-field checkout-field-wide">
                    Street address
                    <input
                      name="address"
                      autoComplete="shipping street-address"
                      value={draft.address}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    City
                    <input
                      name="city"
                      autoComplete="shipping address-level2"
                      value={draft.city}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    State
                    <input
                      name="state"
                      autoComplete="shipping address-level1"
                      value={draft.state}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    Postal code
                    <input
                      name="postalCode"
                      inputMode="numeric"
                      pattern="[0-9]{6}"
                      title="Enter exactly 6 digits."
                      autoComplete="shipping postal-code"
                      value={draft.postalCode}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    Country
                    <input
                      name="country"
                      autoComplete="shipping country-name"
                      value={draft.country}
                      onChange={updateDraft}
                      required
                    />
                  </label>
                  <label className="checkout-check checkout-field-wide">
                    <input
                      name="sameAsBilling"
                      type="checkbox"
                      checked={draft.sameAsBilling}
                      onChange={updateDraft}
                    />
                    <span>Billing address is the same as shipping</span>
                  </label>
                  {!draft.sameAsBilling && (
                    <>
                      <label className="checkout-field checkout-field-wide">
                        Billing street address
                        <input
                          name="billingAddress"
                          autoComplete="billing street-address"
                          value={draft.billingAddress}
                          onChange={updateDraft}
                          required
                        />
                      </label>
                      <label className="checkout-field">
                        Billing city
                        <input
                          name="billingCity"
                          autoComplete="billing address-level2"
                          value={draft.billingCity}
                          onChange={updateDraft}
                          required
                        />
                      </label>
                      <label className="checkout-field">
                        Billing state
                        <input
                          name="billingState"
                          autoComplete="billing address-level1"
                          value={draft.billingState}
                          onChange={updateDraft}
                          required
                        />
                      </label>
                      <label className="checkout-field checkout-field-wide">
                        Billing postal code
                        <input
                          name="billingPostalCode"
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          title="Enter exactly 6 digits."
                          autoComplete="billing postal-code"
                          value={draft.billingPostalCode}
                          onChange={updateDraft}
                          required
                        />
                      </label>
                    </>
                  )}
                </fieldset>

                <fieldset className="checkout-section">
                  <legend>
                    <span>03</span> Delivery
                  </legend>
                  <div className="checkout-shipping-options">
                    {shippingOptions.map((option) => (
                      <label
                        className={`checkout-shipping-option ${draft.shippingMethod === option.id ? "is-selected" : ""}`}
                        key={option.id}
                      >
                        <input
                          type="radio"
                          name="shippingMethod"
                          value={option.id}
                          checked={draft.shippingMethod === option.id}
                          onChange={updateDraft}
                        />
                        <span className="checkout-radio" />
                        <span className="checkout-shipping-copy">
                          <strong>{option.name}</strong>
                          <small>{option.detail}</small>
                        </span>
                        <strong>{formatPrice(option.price)}</strong>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="checkout-section">
                  <legend>
                    <span>04</span> Payment
                  </legend>
                  <p className="checkout-payment-note">Card payment</p>
                  <label className="checkout-field checkout-field-wide">
                    Card number
                    <input
                      name="number"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={card.number}
                      onChange={updateCard}
                      required
                    />
                  </label>
                  <label className="checkout-field checkout-field-wide">
                    Name on card
                    <input
                      name="name"
                      autoComplete="cc-name"
                      value={card.name}
                      onChange={updateCard}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    Expiry (MM / YY)
                    <input
                      name="expiry"
                      type="text"
                      autoComplete="cc-exp"
                      inputMode="numeric"
                      placeholder="MM / YY"
                      maxLength={7}
                      value={card.expiry}
                      onChange={updateCard}
                      required
                    />
                  </label>
                  <label className="checkout-field">
                    Security code
                    <input
                      name="cvv"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="CVV"
                      maxLength={4}
                      value={card.cvv}
                      onChange={updateCard}
                      required
                    />
                  </label>
                </fieldset>

                <label className="checkout-check checkout-terms">
                  <input
                    name="termsAccepted"
                    type="checkbox"
                    checked={draft.termsAccepted}
                    onChange={updateDraft}
                    required
                  />
                  <span>I agree to the terms and conditions.</span>
                </label>
                <button className="checkout-submit" type="submit">
                  Checkout Now <span>{formatPrice(total)}</span>
                </button>
                <p className="checkout-secure-note">
                  Your payment details are used for this demo checkout only and
                  are not saved.
                </p>
              </form>

              <aside className="checkout-summary" aria-label="Order summary">
                <div className="checkout-summary-heading">
                  <h2>Order summary</h2>
                  <span>
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="checkout-items">
                  {cart.map((item) => (
                    <div
                      className="checkout-item"
                      key={`${item.productId}-${item.color}-${item.size}`}
                    >
                      <div className="checkout-item-image">
                        <img src={item.img} alt={item.name} />
                        <span>{item.quantity}</span>
                      </div>
                      <div className="checkout-item-copy">
                        <strong>{item.name}</strong>
                        <span>
                          {item.color} | Size {item.size}
                        </span>
                      </div>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
                <div className="checkout-totals">
                  <div>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div>
                    <span>Shipping</span>
                    <span>{formatPrice(shipping)}</span>
                  </div>
                  <div>
                    <span>Estimated tax</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  {discountApplied && (
                    <div className="checkout-discount">
                      <span>Discount (10%)</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="checkout-grand-total">
                    <strong>Total</strong>
                    <strong>{formatPrice(total)}</strong>
                  </div>
                </div>
                <p className="checkout-summary-footnote">
                  Taxes are estimated at 7.5%.
                </p>
              </aside>
            </div>
          </>
        )}
      </motion.section>
    </motion.div>
  );
};

export default Checkout;
