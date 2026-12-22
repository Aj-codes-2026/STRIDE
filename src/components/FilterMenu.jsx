import { useRef, useState, useEffect } from "react";
import { allIcons } from "../assets/assets";
import Button from "./Button";
import { useTheme } from "../context/contexts";
import { motion, AnimatePresence } from "motion/react";

const filterGroups = {
  colour: [
    { id: "blue", label: "Blue" },
    { id: "green", label: "Green" },
    { id: "black", label: "Black" },
    { id: "red", label: "Red" },
    { id: "pink", label: "Pink" },
    { id: "brown", label: "Brown" },
    { id: "grey", label: "Grey" },
    { id: "maroon", label: "Maroon" },
    { id: "sky", label: "Sky" },
    { id: "tan", label: "Tan" },
    { id: "carton", label: "Carton" },
    { id: "camouflage", label: "Camouflage" },
    { id: "navy Blue", label: "Navy Blue" },
    { id: "white", label: "White" },
    { id: "ash", label: "Ash" },
    { id: "burgundy", label: "Burgundy" },
    { id: "yellow", label: "Yellow" },
    { id: "sage", label: "Sage" },
    { id: "cream", label: "Cream" },
    { id: "lavender", label: "Lavender" },
    { id: "taupe", label: "Taupe" },
    { id: "plum", label: "Plum" },
  ],
  brand: [
    { id: "nike", label: "Nike" },
    { id: "adidas", label: "Adidas" },
    { id: "louis Vuitton", label: "Louis Vuitton" },
    { id: "dr martens", label: "Dr. Martens" },
    { id: "Sam Edelman", label: "Sam Edelman" },
    { id: "timberland", label: "Timberland" },
    { id: "BIGTREE", label: "BIGTREE" },
    { id: "mucccute", label: "Mucccute" },
  ],
  type: [
    { id: "sneakers", label: "Sneakers" },
    { id: "loafers", label: "Loafers" },
    { id: "heels", label: "Heels" },
    { id: "boots", label: "Boots" },
    { id: "slides", label: "Slides" },
    { id: "derby", label: "Derby" },
    { id: "oxford", label: "Oxford" },
    { id: "monk strap", label: "Monk Strap" },
    { id: "flats", label: "Flats" },
    { id: "boat Shoes", label: "Boat Shoes" },
    { id: "sandals", label: "Sandals" },
    { id: "wedges", label: "Wedges" },
  ],
  size: [
    { id: 38, label: "38" },
    { id: 39, label: "39" },
    { id: 40, label: "40" },
    { id: 41, label: "41" },
    { id: 42, label: "42" },
    { id: 43, label: "43" },
    { id: 44, label: "44" },
    { id: 45, label: "45" },
    { id: 46, label: "46" },
  ],
  gender: [
    { id: "male", label: "Male" },
    { id: "female", label: "Female" },
  ],
};

const FilterMenu = ({ filters, setFilters, hasFilters, productNum }) => {
  const [draftFilters, setDraftFilters] = useState({
    colour: [],
    type: [],
    brand: [],
    size: [],
    gender: [],
  });
  const [showFilter, setShowFilter] = useState(null);
  const filterMenuRef = useRef(null);
  const { darkMode } = useTheme();

  const toggleFilter = (filterName) => {
    setShowFilter((prev) => (prev === filterName ? null : filterName));
    setDraftFilters((prev) => ({
      ...prev,
      [filterName]: filters[filterName],
    }));
  };

  const handleCheckboxChange = (groupName, optionId, checked) => {
    setDraftFilters((prev) => ({
      ...prev,
      [groupName]: checked
        ? prev[groupName].includes(optionId)
          ? prev[groupName]
          : [...prev[groupName], optionId]
        : prev[groupName].filter((item) => item !== optionId),
    }));
  };

  const handleClearAll = (groupName) => {
    setDraftFilters((prev) => ({ ...prev, [groupName]: [] }));
  };

  const handleSave = (groupName) => {
    setFilters((prev) => ({
      ...prev,
      [groupName]: draftFilters[groupName],
    }));
    setShowFilter(null);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!filterMenuRef.current?.contains(event.target)) {
        setShowFilter(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className="filter-menu" ref={filterMenuRef}>
      <span>Filter By:</span>
      <div className="filters-div">
        {Object.entries(filterGroups).map(([groupName, options]) => (
          <div className="filter" key={groupName}>
            <button
              type="button"
              className={`filter-text ${showFilter === groupName ? "open-filter" : ""}`}
              onClick={() => toggleFilter(groupName)}
              aria-expanded={showFilter === groupName}
              aria-controls={`filter-${groupName}`}
            >
              <p>{groupName.charAt(0).toUpperCase() + groupName.slice(1)}</p>
              <motion.img
                initial={false}
                animate={{ rotate: showFilter === groupName ? 90 : 270 }}
                transition={{ duration: 0.3 }}
                src={
                  darkMode ? allIcons.arrowIconWhite : allIcons.arrowIconBlack
                }
                alt=""
              />
            </button>

            <AnimatePresence initial={false}>
              {showFilter === groupName ? (
                <motion.div
                  id={`filter-${groupName}`}
                  className="filter-selection"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  <span>Please select one or more</span>
                  <div className="filter-test">
                    {options.map((option) => (
                      <label key={option.id}>
                        <input
                          id={`${groupName}-${option.id}`.replace(/\s+/g, "-")}
                          type="checkbox"
                          checked={draftFilters[groupName].includes(option.id)}
                          onChange={(event) =>
                            handleCheckboxChange(
                              groupName,
                              option.id,
                              event.target.checked,
                            )
                          }
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                  <div className="filter-btn-group">
                    <Button
                      width="110px"
                      title="Clear All"
                      className="btn-two"
                      onClick={() => handleClearAll(groupName)}
                    />
                    <Button
                      width="110px"
                      title="Save"
                      onClick={() => handleSave(groupName)}
                    />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="filter-result">
        {hasFilters
          ? productNum === 0
            ? "(No products found)"
            : `(${productNum} product${productNum === 1 ? "" : "s"} found)`
          : null}
      </p>
    </div>
  );
};

export default FilterMenu;
