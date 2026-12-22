import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import FilterMenu from "./FilterMenu";
import ShopItem from "./ShopItem";
import Button from "./Button";
import Modal from "./Modal";
import { useTheme } from "../context/contexts";
import { useSelected } from "../context/contexts";
import { useScroll } from "../context/contexts";
import { allIcons } from "../assets/assets";
import { productCatalog } from "../data/productsData";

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
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      delay: i * 0.1,
    },
  }),
};

const EMPTY_FILTERS = {
  colour: [],
  type: [],
  brand: [],
  size: [],
  gender: [],
};

const filterChecks = {
  colour: (product, values) =>
    product.availableColors.some(({ colorName }) =>
      values.some((value) => colorName.toLowerCase() === value.toLowerCase()),
    ),

  type: (product, values) =>
    values.some(
      (value) =>
        product.productDetails.shoeType.toLowerCase() === value.toLowerCase(),
    ),

  brand: (product, values) =>
    values.some(
      (value) =>
        product.productDetails.shoeBrand.toLowerCase() === value.toLowerCase(),
    ),

  size: (product, values) =>
    product.availableColors.some((color) =>
      color.sizeRange.some((s) => values.includes(s)),
    ),

  gender: (product, values) =>
    product.productDetails.targetAudience.some((audience) =>
      values.includes(audience.toLowerCase()),
    ),
};

const Products = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [visibleCount, setVisibleCount] = useState(8);
  const { darkMode } = useTheme();
  const { register } = useScroll();
  const { isOpen, openModal } = useSelected();

  const filteredProducts = useMemo(() => {
    const activeFilters = Object.entries(filters).filter(
      ([key, values]) => values.length > 0 && filterChecks[key],
    );

    if (activeFilters.length === 0) {
      return productCatalog;
    }

    return productCatalog.filter((product) =>
      activeFilters.every(([key, values]) =>
        filterChecks[key](product, values),
      ),
    );
  }, [filters]);

  const updateFilters = (updater) => {
    setFilters(updater);
    setVisibleCount(8);
  };

  const clearFilters = () => {
    updateFilters(EMPTY_FILTERS);
  };

  const hasFilters = Object.values(filters).some(
    (values) => Array.isArray(values) && values.length > 0,
  );

  const gridRef = useRef(null);

  return (
    <>
      <section id="shop" className="page-section" ref={register("shop")}>
        <h2>Our Collection</h2>

        <div className="filter-actions">
          <FilterMenu
            filters={filters}
            setFilters={updateFilters}
            hasFilters={hasFilters}
            productNum={filteredProducts.length}
          />
          {hasFilters && filteredProducts.length > 0 && (
            <Button
              title="Clear filters"
              fontSize="14px"
              className="btn-two clear-filter-btn"
              onClick={clearFilters}
            />
          )}
        </div>

        <motion.div
          className="shop-display"
          ref={gridRef}
          variants={container}
          initial="hidden"
        >
          {filteredProducts.slice(0, visibleCount).map((product, index) => (
            <motion.div
              key={product.id}
              variants={item}
              custom={index % 8}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <ShopItem
                img={product.availableColors[0].colorImg}
                featured={product.performanceAndPricing.featured}
                title={product.shortTitle}
                rating={product.performanceAndPricing.rating}
                review={product.performanceAndPricing.reviewCount}
                price={product.performanceAndPricing.price}
                stockLeft={product.performanceAndPricing.stockLeft}
                onClick={() => openModal(product)}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="no-results">
            <p>No shoes match these filters.</p>
            <Button
              title="Clear filters"
              fontSize="14px"
              className="btn-two clear-filter-btn"
              onClick={clearFilters}
            />
          </div>
        )}

        {visibleCount < filteredProducts.length && (
          <span
            className="more-btn"
            onClick={() => setVisibleCount((prev) => prev + 8)}
          >
            Load More
            <img
              src={darkMode ? allIcons.arrowIconWhite : allIcons.arrowIconBlack}
              alt=""
            />
          </span>
        )}

        <AnimatePresence>{isOpen && <Modal key="modal" />}</AnimatePresence>
      </section>
      <hr />
    </>
  );
};

export default Products;
