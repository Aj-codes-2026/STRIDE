import { useMemo } from "react";
import { motion } from "motion/react";
import Button from "./Button";
import { useScroll } from "../context/contexts";
import { carouselImgs } from "../assets/assets";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const highlightedItem = {
  hidden: { opacity: 0, x: -70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      opacity: { duration: 0.5, ease: "easeOut" },
      x: { duration: 0.6, ease: "easeOut" },
    },
  },
};

const columnUp = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.7 },
  },
};

const columnDown = {
  hidden: { opacity: 0, y: -100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.85 },
  },
};

const shuffledImg = (imgs) => {
  const copy = [...imgs];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const Hero = () => {
  const { register } = useScroll();

  const { shuffeledFirst, shuffeledSecond } = useMemo(() => {
    const midpoint = Math.ceil(carouselImgs.length / 2);
    return {
      shuffeledFirst: shuffledImg(carouselImgs.slice(0, midpoint)),
      shuffeledSecond: shuffledImg(carouselImgs.slice(midpoint)),
    };
  }, []);
  const firstCarouselDuration = `${(70 * shuffeledFirst.length) / 5}s`;
  const secondCarouselDuration = `${(70 * shuffeledSecond.length) / 5}s`;

  return (
    <section id="home" ref={register("home")}>
      <motion.div
        className="main-hero"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={item}>
          Walk Every Step
          <br />
          with
          <br />
          Confidence
        </motion.h1>
        <motion.span className="hero-text" variants={item}>
          Curated footwear for your lifestyle. Premium shoes designed for
          movement, built for lasting style.
        </motion.span>
        <Button
          variants={highlightedItem}
          title="Shop Now"
          width="120px"
          height="40px"
          fontSize="16px"
          className="hero-btn"
          onClick={() =>
            document
              .getElementById("shop")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        />
      </motion.div>

      <div className="carousel-container" aria-hidden="true">
        <motion.div
          className="carousel"
          variants={columnUp}
          initial="hidden"
          animate="visible"
        >
          <div
            className="group"
            style={{ "--carousel-duration": firstCarouselDuration }}
          >
            {shuffeledFirst.map((item, index) => {
              return (
                <div className="card" key={index}>
                  <img src={item.sliderImg} alt="" loading="lazy" />
                </div>
              );
            })}
          </div>
          <div
            className="group"
            style={{ "--carousel-duration": firstCarouselDuration }}
          >
            {shuffeledFirst.map((item, index) => {
              return (
                <div className="card" key={index}>
                  <img src={item.sliderImg} alt="" loading="lazy" />
                </div>
              );
            })}
          </div>
        </motion.div>
        <motion.div
          className="carousel reverse-carousel"
          variants={columnDown}
          initial="hidden"
          animate="visible"
        >
          <div
            className="group reverse"
            style={{ "--carousel-duration": secondCarouselDuration }}
          >
            {shuffeledSecond.map((item, index) => {
              return (
                <div className="card" key={index}>
                  <img src={item.sliderImg} alt="" loading="lazy" />
                </div>
              );
            })}
          </div>
          <div
            className="group reverse"
            style={{ "--carousel-duration": secondCarouselDuration }}
          >
            {shuffeledSecond.map((item, index) => {
              return (
                <div className="card" key={index}>
                  <img src={item.sliderImg} alt="" loading="lazy" />
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
