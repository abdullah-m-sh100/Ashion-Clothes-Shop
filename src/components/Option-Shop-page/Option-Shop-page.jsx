import { useState } from "react";
import { FiSliders } from "react-icons/fi";
import Reveal from "../Reveal/Reveal";
import { data } from "../../mock/data";
import {
  CATEGORIES,
  COLORS,
  NO_FILTERS,
  SIZES,
} from "../Shop_section/shopFilters";
import "./Option-Shop-page.css";

const toggle = (list, value) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

const countIn = (category) =>
  category === "all"
    ? data.length
    : data.filter((item) => item.categories === category).length;

const OptionShopPage = ({ filters, onChange }) => {
  // Only matters on small screens, where the panel is collapsed
  const [open, setOpen] = useState(false);
  const { category, sizes, colors } = filters;
  const active = (category !== "all" ? 1 : 0) + sizes.length + colors.length;

  return (
    <Reveal as="aside" from="left" className="OptionShopPage">
      <button
        type="button"
        className="filters-toggle"
        aria-expanded={open}
        aria-controls="shop-filters"
        onClick={() => setOpen(!open)}
      >
        <FiSliders aria-hidden="true" />
        Filters {active > 0 && <span>{active}</span>}
      </button>

      <div id="shop-filters" className={`panel ${open ? "open" : ""}`}>
        <section>
          <h2>Categories</h2>
          <ul className="categories">
            {CATEGORIES.map(({ key, label }) => (
              <li key={key}>
                <button
                  type="button"
                  aria-pressed={category === key}
                  onClick={() => onChange({ ...filters, category: key })}
                >
                  {label}
                  <span>{countIn(key)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Size</h2>
          <div className="sizes">
            {SIZES.map((size) => (
              <button
                type="button"
                key={size}
                aria-pressed={sizes.includes(size)}
                onClick={() =>
                  onChange({ ...filters, sizes: toggle(sizes, size) })
                }
              >
                {size}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2>Color</h2>
          <div className="colors">
            {COLORS.map(({ key, swatch }) => (
              <button
                type="button"
                key={key}
                title={key}
                aria-label={key}
                aria-pressed={colors.includes(key)}
                style={{ backgroundColor: swatch }}
                onClick={() =>
                  onChange({ ...filters, colors: toggle(colors, key) })
                }
              />
            ))}
          </div>
        </section>

        {active > 0 && (
          <button
            type="button"
            className="pill-btn outline"
            onClick={() => onChange(NO_FILTERS)}
          >
            Clear filters
          </button>
        )}
      </div>
    </Reveal>
  );
};

export default OptionShopPage;
