import "./New_product_home.css";
import ProductCard from "../product_card/product_card";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { data } from "../../mock/data";
import Reveal from "../Reveal/Reveal";
import SectionHead from "../SectionHead/SectionHead";

const TABS = [
  { key: "all", label: "All" },
  { key: "women", label: "Women’s" },
  { key: "men", label: "Men’s" },
  { key: "kids", label: "Kid’s" },
];

const NewProductHome = () => {
  let [cardView, setCardView] = useState("all");

  const inTab = (key) =>
    data.filter(
      (item) =>
        item.isNewProduct && (key === "all" || item.categories === key),
    );
  const products = inTab(cardView);
  const activeIndex = TABS.findIndex((tab) => tab.key === cardView);

  return (
    <section className="NewProductHome">
      <SectionHead eyebrow="Just arrived" title="New products">
        {/* --active moves the sliding highlight under the selected tab */}
        <ul
          className="filter"
          aria-label="Filter new products"
          style={{ "--tabs": TABS.length, "--active": activeIndex }}
        >
          {TABS.map(({ key, label }) => (
            <li key={key}>
              <button
                type="button"
                aria-pressed={cardView === key}
                onClick={() => setCardView(key)}
              >
                {label}
                <span className="count">{inTab(key).length}</span>
              </button>
            </li>
          ))}
        </ul>
      </SectionHead>

      <div className="all-cards">
        {products.map((product, index) => (
          <Reveal key={product.id} delay={(index % 4) * 100}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>

      <Link className="pill-btn outline view-all" to="/shop">
        View all products
        <FiArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
};

export default NewProductHome;
