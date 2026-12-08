import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import "./Hero_home.css";
import Reveal from "../Reveal/Reveal";

import womenImg from "../../assets/categories/category-1.jpg";
import menImg from "../../assets/categories/category-2.jpg";
import kidsImg from "../../assets/categories/category-3.jpg";
import cosmeticImg from "../../assets/categories/category-4.jpg";
import accessoriesImg from "../../assets/categories/category-5.jpg";
import { data } from "../../mock/data";

// `color` matches each photo's own background
const CATEGORIES = [
  { key: "men", title: "Men’s", image: menImg, color: "#bde3da" },
  { key: "kids", title: "Kid’s", image: kidsImg, color: "#d5d5ef" },
  { key: "cosmetic", title: "Cosmetics", image: cosmeticImg, color: "#fcdce2" },
  {
    key: "accessories",
    title: "Accessories",
    image: accessoriesImg,
    color: "#cce3f6",
  },
];

const countItems = (category) =>
  data.filter((item) => item.categories === category).length;

const HeroHome = () => {
  return (
    <section className="HeroHome" aria-label="Featured collections">
      <div className="hero-banner">
        <img src={womenImg} alt="" fetchPriority="high" />
        <div className="hero-copy">
          <p className="eyebrow">New collection</p>
          <h1>Women’s fashion</h1>
          <p className="lead">
            Statement jackets, easy essentials and everything in between.
          </p>
          <Link className="pill-btn" to="/shop?category=women">
            Shop now
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="hero-categories">
        {CATEGORIES.map(({ key, title, image, color }, i) => (
          <Reveal as="li" from="zoom" key={key} delay={i * 110}>
            <Link
              className="category-card"
              to={`/shop?category=${key}`}
              style={{ backgroundColor: color }}
            >
              <img src={image} alt="" />
              <span className="category-label">
                <span>
                  <strong>{title}</strong>
                  <small>{countItems(key)} items</small>
                </span>
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};

export default HeroHome;
