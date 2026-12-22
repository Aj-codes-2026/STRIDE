import Button from "./Button";
import { motion } from "motion/react";
import { useSelected } from "../context/contexts";
import { productCatalog } from "../data/productsData";
import { featuredShoes } from "../assets/assets";

const Featured = () => {
  const { openModal } = useSelected();

  return (
    <section id="featured" className="page-section">
      <motion.div
        className="feature-details"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="featured-texts">
          <span>Shoe of the week:</span>
          <h3>Nike Dunk Low Retro</h3>
        </div>
        <h2>Reclaiming the Streets with unmatched style</h2>
        <p>
          Born from raw culture and built for the modern pavement. We fused
          timeless heritage design with aggressive modern aesthetics. Every
          single stitch is engineered to demand absolute attention. Elevate your
          rotation and claim your place in the movement.
        </p>
        <div className="specs">
          <p>
            <span>🏀</span>Retro Hoop Heritage
          </p>
          <p>
            <span>💨</span>Pivot-Circle Grip
          </p>
          <p>
            <span>👟</span>Premium Soft Leather
          </p>
        </div>
        <Button
          title="Buy Now"
          width="120px"
          height="40px"
          fontSize="16px"
          className="hero-btn"
          onClick={() => {
            const product = productCatalog.find(
              (product) => product.id === "nike-dunk-low-royal-blue-white",
            );
            if (product) openModal(product);
          }}
        />
      </motion.div>

      <motion.div
        className="feature-img-cnt"
        initial={{ opacity: 0, x: 50, scale: 0.85 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={featuredShoes} alt="Nike Dunk Low Retro sneaker" />
      </motion.div>
    </section>
  );
};

export default Featured;
