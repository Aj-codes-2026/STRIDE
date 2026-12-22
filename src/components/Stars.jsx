const Stars = ({ rating, max = 5 }) => {
  const numericRating = Number(rating) || 0;
  const numericMax = Number(max) > 0 ? Number(max) : 5;
  const percent = Math.min(Math.max(numericRating / numericMax, 0), 1) * 100;

  return (
    <span
      className="stars"
      role="img"
      aria-label={`Rated ${numericRating} out of ${numericMax}`}
    >
      <span className="stars-empty" aria-hidden="true">
        ★★★★★
      </span>
      <span
        className="stars-filled"
        aria-hidden="true"
        style={{ width: `${percent}%` }}
      >
        ★★★★★
      </span>
    </span>
  );
};

export default Stars;
