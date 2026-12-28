import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { useScroll } from "../context/contexts";
import { galleryShoes } from "../assets/assets";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 70,
  },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay },
  }),
};

const FadeImage = ({ images, className, intervalTime = 10000 }) => {
  const [current, setCurrent] = useState(0);
  const [loadedImages, setLoadedImages] = useState(() => new Set());

  const markImageLoaded = (index) => {
    setLoadedImages((loaded) => {
      if (loaded.has(index)) return loaded;
      const next = new Set(loaded);
      next.add(index);
      return next;
    });
  };

  useEffect(() => {
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [images, intervalTime]);

  return (
    <div
      className={`${className} skeleton-image${loadedImages.has(current) ? "" : " is-loading"}`}
      aria-hidden="true"
    >
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt=""
          className={`gallery-fade-img ${index === current ? "active" : ""}`}
          onLoad={() => markImageLoaded(index)}
          onError={() => markImageLoaded(index)}
          loading="lazy"
        />
      ))}
    </div>
  );
};

const Reveal = ({ children, delay = 0, className = "", style }) => {
  return (
    <motion.div
      className={className}
      style={style}
      variants={item}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      custom={delay}
    >
      {children}
    </motion.div>
  );
};

function Gallery() {
  const { register } = useScroll();

  const galleryImages = useMemo(
    () => ({
      image1: [
        galleryShoes[0].shoeImg,
        galleryShoes[15].shoeImg,
        galleryShoes[8].shoeImg,
        galleryShoes[11].shoeImg,
        galleryShoes[35].shoeImg,
        galleryShoes[13].shoeImg,
      ],
      image2: [
        galleryShoes[1].shoeImg,
        galleryShoes[10].shoeImg,
        galleryShoes[18].shoeImg,
        galleryShoes[21].shoeImg,
        galleryShoes[34].shoeImg,
        galleryShoes[44].shoeImg,
      ],
      image3: [
        galleryShoes[2].shoeImg,
        galleryShoes[49].shoeImg,
        galleryShoes[26].shoeImg,
        galleryShoes[17].shoeImg,
        galleryShoes[36].shoeImg,
        galleryShoes[43].shoeImg,
      ],
      image4: [
        galleryShoes[50].shoeImg,
        galleryShoes[12].shoeImg,
        galleryShoes[28].shoeImg,
        galleryShoes[33].shoeImg,
        galleryShoes[37].shoeImg,
        galleryShoes[47].shoeImg,
      ],
      image5: [
        galleryShoes[4].shoeImg,
        galleryShoes[20].shoeImg,
        galleryShoes[29].shoeImg,
        galleryShoes[22].shoeImg,
        galleryShoes[40].shoeImg,
        galleryShoes[51].shoeImg,
      ],
      image6: [
        galleryShoes[5].shoeImg,
        galleryShoes[14].shoeImg,
        galleryShoes[25].shoeImg,
        galleryShoes[27].shoeImg,
        galleryShoes[39].shoeImg,
        galleryShoes[42].shoeImg,
      ],
      image7: [
        galleryShoes[6].shoeImg,
        galleryShoes[9].shoeImg,
        galleryShoes[30].shoeImg,
        galleryShoes[31].shoeImg,
        galleryShoes[52].shoeImg,
        galleryShoes[46].shoeImg,
      ],
      image8: [
        galleryShoes[7].shoeImg,
        galleryShoes[16].shoeImg,
        galleryShoes[23].shoeImg,
        galleryShoes[32].shoeImg,
        galleryShoes[38].shoeImg,
        galleryShoes[45].shoeImg,
      ],
      image9: [
        galleryShoes[3].shoeImg,
        galleryShoes[19].shoeImg,
        galleryShoes[24].shoeImg,
        galleryShoes[53].shoeImg,
        galleryShoes[41].shoeImg,
        galleryShoes[48].shoeImg,
      ],
    }),
    [],
  );

  const renderTile = ({
    order,
    images,
    size,
    interval,
    delay = 0,
    mobileOnly = false,
  }) => (
    <Reveal
      key={order}
      delay={delay}
      className={`gallery-tile${mobileOnly ? " mobile-only" : ""}`}
      style={{ "--phone-order": order }}
    >
      <FadeImage images={images} className={size} intervalTime={interval} />
    </Reveal>
  );

  return (
    <section id="gallery" className="page-section" ref={register("gallery")}>
      <motion.div
        className="gallery-cnt"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <div className="gallery-group">
          {renderTile({
            order: 0,
            images: galleryImages.image1,
            size: "image-cnt1",
          })}
          {renderTile({
            order: 1,
            images: galleryImages.image2,
            size: "image-cnt1",
            interval: 11000,
          })}
          {renderTile({
            order: 2,
            images: galleryImages.image3,
            size: "image-cnt2",
            interval: 9000,
          })}
        </div>

        <div className="gallery-group">
          {renderTile({
            order: 3,
            images: galleryImages.image4,
            size: "image-cnt2",
            interval: 10500,
          })}
          {renderTile({
            order: 5,
            images: galleryImages.image5,
            size: "image-cnt2",
            interval: 6000,
            delay: 0.4,
          })}

          <span className="gallery-header">
            <h2>Step Up</h2>
            <p>Shoes that speak louder than words</p>
          </span>

          {renderTile({
            order: 6,
            images: galleryImages.image6,
            size: "image-cnt1",
            interval: 7500,
          })}
        </div>

        <div className="gallery-group">
          {renderTile({
            order: 7,
            images: galleryImages.image7,
            size: "image-cnt1",
            interval: 5000,
            delay: 0.3,
          })}
          {renderTile({
            order: 8,
            images: galleryImages.image8,
            size: "image-cnt1",
            interval: 7000,
          })}
          {renderTile({
            order: 9,
            images: galleryImages.image9,
            size: "image-cnt2",
            delay: 0.3,
          })}
          {renderTile({
            order: 10,
            images: galleryImages.image1,
            size: "image-cnt1",
            interval: 8000,
            mobileOnly: true,
          })}
        </div>
      </motion.div>
    </section>
  );
}

export default Gallery;
