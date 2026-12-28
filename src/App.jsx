import Header from "./components/Header";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Gallery from "./components/Gallery";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import Products from "./components/Products";
import { useCart } from "./context/contexts";
import { useCheckout } from "./context/contexts";
import { AnimatePresence } from "motion/react";
import { lazy, Suspense } from "react";

const Checkout = lazy(() => import("./components/Checkout"));

const App = () => {
  const { isCheckoutOpen } = useCheckout();
  const { toastType } = useCart();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <p
        className={`added-message ${toastType === "added" ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        Item added to cart!
      </p>
      <p
        className={`updated-message ${toastType === "updated" ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        Cart updated!
      </p>
      <p
        className={`removed-message ${toastType === "removed" ? "show" : ""}`}
        role="status"
        aria-live="polite"
      >
        Item removed from cart.
      </p>

      <Header />
      <main id="main-content">
        <Hero />
        <Featured />
        <Products />
        <Gallery />
        <Newsletter />
      </main>
      <Footer />
      <AnimatePresence>
        {isCheckoutOpen && (
          <Suspense fallback={null}>
            <Checkout />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
