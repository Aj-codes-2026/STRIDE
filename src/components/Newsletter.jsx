import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import Button from "./Button";

const slide = { duration: 0.2, delay: 0.2, ease: "linear" };
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isEmailActive, setIsEmailActive] = useState(false);
  const [isloaderActive, setIsLoaderActive] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isInvalidEmail, setIsInvalidEmail] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const later = (fn, delay) => {
    timersRef.current.push(setTimeout(fn, delay));
  };

  const isBusy = isloaderActive || isSubscribed;

  const validateEmail = (event) => {
    event.preventDefault();
    if (isBusy) return;

    const emailValue = email.trim();

    if (!emailRegex.test(emailValue)) {
      setIsEmailActive(true);
      setIsInvalidEmail(true);
      later(() => {
        setIsInvalidEmail(false);
        setIsEmailActive(false);
      }, 2000);
      return;
    }

    setIsInvalidEmail(false);
    setIsEmailActive(true);
    setIsLoaderActive(true);
    setEmail("");
    later(() => {
      setIsLoaderActive(false);
      setIsSubscribed(true);
      later(() => {
        setIsSubscribed(false);
        setIsEmailActive(false);
      }, 2000);
    }, 2000);
  };

  return (
    <section className="page-section">
      <motion.div
        className="news-cnt"
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
          transition: { duration: 3, ease: [0.22, 1, 0.36, 1] },
        }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>Subscribe to our email newsletter and get 10% off</h2>
        <p>
          Get early access to new arrivals, latest trends, exclusive offers and
          events by subscribing to our newsletter
        </p>
        <motion.div
          className="email-cnt"
          initial={false}
          animate={{ top: isEmailActive ? "100%" : "78%" }}
          transition={slide}
        >
          <form className="email-form" onSubmit={validateEmail} noValidate>
            <label className="sr-only" htmlFor="news-email">
              Email address
            </label>
            <input
              id="news-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isBusy}
            />
            <Button
              type="submit"
              width="100px"
              height="40px"
              title="Sign Up"
              fontSize="16px"
              disabled={isBusy}
            />
          </form>
        </motion.div>
        <motion.div
          className="loader"
          initial={false}
          animate={{ top: isloaderActive ? "80%" : "110%" }}
          transition={slide}
        >
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </motion.div>
        <motion.span
          className="subscribed"
          role="status"
          aria-live="polite"
          initial={false}
          animate={{ top: isSubscribed ? "78%" : "100%" }}
          transition={slide}
        >
          Email subscribed! Please check your email for confirmation.
        </motion.span>
        <motion.span
          className="invalid-email"
          role="alert"
          initial={false}
          animate={{ top: isInvalidEmail ? "78%" : "100%" }}
          transition={slide}
        >
          Please enter a valid email address!
        </motion.span>
      </motion.div>
    </section>
  );
};

export default Newsletter;
