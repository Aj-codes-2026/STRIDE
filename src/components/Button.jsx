import { motion } from "motion/react";

const Button = ({
  width,
  height,
  fontSize,
  className,
  onClick,
  title,
  disabled,
  variants,
  type = "button",
}) => {
  const canHover =
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover)").matches;

  return (
    <motion.button
      style={{
        width,
        height,
        fontSize,
      }}
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      variants={variants}
      whileHover={
        canHover
          ? variants
            ? { scale: 1.01 }
            : { y: -2, scale: 1.01 }
          : undefined
      }
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
    >
      <span>{title}</span>
    </motion.button>
  );
};

export default Button;
