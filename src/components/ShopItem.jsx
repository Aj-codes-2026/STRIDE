import { useState, useEffect, useRef } from "react";
import Button from "./Button";
import Stars from "./Stars";
import { allIcons } from "../assets/assets";

const ShopItem = ({
  img,
  title,
  rating,
  review,
  price,
  onClick,
  featured,
  stockLeft,
}) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <div className="item-cnt">
      {featured && (
        <img className="featured-product" src={allIcons.featuredBadge} alt="" />
      )}
      <button
        type="button"
        className={`item-img-cnt skeleton-image ${loaded ? "" : "is-loading"}`}
        onClick={onClick}
        aria-label={`View options for ${title}`}
        style={{
          border: featured ? "2px solid var(--highlight-color)" : "none",
        }}
      >
        <img
          ref={imgRef}
          src={img}
          alt={title}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
          loading="lazy"
        />
      </button>
      <div className="item-info">
        <p className="item-title">{title}</p>
        <p className="reviews">
          {rating}
          <span className="rating">
            <Stars rating={rating} />
          </span>
          {`(${review} reviews)`}
        </p>
        <div className="item-footer">
          <span className="price">
            <span>₦</span>
            {price}
          </span>
          {stockLeft !== undefined && stockLeft <= 5 && (
            <p className="stock-note">Only {stockLeft} left</p>
          )}
          <Button
            title="View Options"
            width="102px"
            height="33px"
            fontSize="12.5px"
            onClick={onClick}
          />
        </div>
      </div>
    </div>
  );
};

export default ShopItem;
