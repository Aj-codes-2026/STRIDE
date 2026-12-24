const NavLinks = ({
  link,
  Icon,
  badge = 0,
  onClick,
  className = "",
  ariaExpanded,
  ariaControls,
}) => {
  const formattedText = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <li className={className}>
      <button
        type="button"
        className="nav-icon"
        aria-label={formattedText(link)}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
        onClick={onClick}
      >
        <Icon size={26} aria-hidden="true" />
        {badge > 0 && <span className="cart-badge">{badge}</span>}
      </button>
      <span className="nav-link" onClick={onClick}>
        {formattedText(link)}
      </span>
    </li>
  );
};

export default NavLinks;
