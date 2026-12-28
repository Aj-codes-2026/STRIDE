import { useState, useEffect, lazy, Suspense, useRef } from "react";
import {
  MdHome,
  MdShoppingBag,
  MdShoppingCart,
  MdPhotoLibrary,
} from "react-icons/md";
import { motion } from "motion/react";
import NavLinks from "./NavLinks";
import { useTheme } from "../context/contexts";
import { useCart } from "../context/contexts";
import { useScroll } from "../context/contexts";
import { allIcons } from "../assets/assets";

const Cart = lazy(() => import("./Cart"));

const drawerLinks = [
  { label: "Home", href: "#home" },
  { label: "Featured", href: "#featured" },
  { label: "Shop", href: "#shop" },
  { label: "Gallery", href: "#gallery" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);
  const menuRef = useRef(null);
  const hamburgerRef = useRef(null);
  const openerRef = useRef(null);
  const { darkMode, toggleDarkMode } = useTheme();
  const { totalItems, isCartOpen, setIsCartOpen } = useCart();
  const { scrollTo } = useScroll();

  const navIcons = [
    { iconName: "home", Icon: MdHome },
    { iconName: "shop", Icon: MdShoppingBag },
    { iconName: "cart", Icon: MdShoppingCart },
    { iconName: "gallery", Icon: MdPhotoLibrary },
  ];

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleOutside = (event) => {
      if (
        menuRef.current?.contains(event.target) ||
        hamburgerRef.current?.contains(event.target)
      )
        return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen && openerRef.current) {
      openerRef.current.focus({ preventScroll: true });
      openerRef.current = null;
    }
  }, [menuOpen]);

  useEffect(() => {
    if (isCartOpen) setCartLoaded(true);
  }, [isCartOpen]);

  return (
    <>
      {isCartOpen && <div className="cart-backdrop" aria-hidden="true" />}

      <motion.header
        className={isCartOpen ? "cart-active" : ""}
        initial={false}
        animate={{ width: "92%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="nav-bar">
          <a href="#home">
            <img
              className="logo"
              src={darkMode ? allIcons.logoDark : allIcons.logoLight}
              alt="STRIDE home"
            />
          </a>

          <nav>
            <ul>
              {navIcons.map((icon) => (
                <NavLinks
                  key={icon.iconName}
                  Icon={icon.Icon}
                  link={icon.iconName}
                  className={
                    icon.iconName === "cart" ? "nav-cart" : "nav-extra"
                  }
                  badge={
                    icon.iconName === "cart" && !isCartOpen ? totalItems : 0
                  }
                  ariaExpanded={
                    icon.iconName === "cart" ? isCartOpen : undefined
                  }
                  ariaControls={
                    icon.iconName === "cart" ? "shopping-cart" : undefined
                  }
                  onClick={() => {
                    if (icon.iconName === "cart") {
                      setIsCartOpen(!isCartOpen);
                    } else {
                      setIsCartOpen(false);
                      scrollTo(icon.iconName);
                    }
                  }}
                />
              ))}
            </ul>
          </nav>

          <button
            ref={hamburgerRef}
            type="button"
            className={`hamburger ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              if (!menuOpen) openerRef.current = document.activeElement;
              setIsCartOpen(false);
              setMenuOpen(!menuOpen);
            }}
          >
            <span />
            <span />
            <span />
          </button>

          <p className={isCartOpen ? "motto hidden" : "motto"}>
            Premium footwear for every occasion
          </p>

          <label className="switch switch-desktop">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
              aria-label="Enable dark mode"
            />
            <span className="slider"></span>
          </label>
        </div>

        {cartLoaded && (
          <Suspense fallback={null}>
            <Cart />
          </Suspense>
        )}
      </motion.header>

      <nav
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-label="Mobile menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {drawerLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}

        <div className="drawer-theme">
          <span>Dark mode</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
              aria-label="Enable dark mode"
            />
            <span className="slider"></span>
          </label>
        </div>

        <p className="drawer-tagline">Premium footwear for every occasion</p>
      </nav>
    </>
  );
};

export default Header;
