import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./Hero_home.css";
import Picture from "../Picture/Picture";
import { HERO_SIZES } from "./heroImage";

import womenImg from "../../assets/categories/category-1.jpg?hero";
import menImg from "../../assets/categories/category-2.jpg?tile";
import kidsImg from "../../assets/categories/category-3.jpg?tile";
import cosmeticImg from "../../assets/categories/category-4.jpg?tile";
import accessoriesImg from "../../assets/categories/category-5.jpg?tile";
import { data } from "../../mock/data";

// `color` matches each photo's own background, so the photo has no visible edge
const CATEGORIES = [
  { key: "men", title: "Men’s", image: menImg, color: "#bde3d8" },
  { key: "kids", title: "Kid’s", image: kidsImg, color: "#d4d4ee" },
  { key: "cosmetic", title: "Cosmetics", image: cosmeticImg, color: "#fcdce1" },
  {
    key: "accessories",
    title: "Accessories",
    image: accessoriesImg,
    color: "#cce3f5",
  },
];

const countItems = (category) =>
  data.filter((item) => item.categories === category).length;

const HeroHome = () => {
  return (
    <section className="HeroHome" aria-label="Featured collections">
      <div className="hero-banner">
        <Picture image={womenImg} sizes={HERO_SIZES} priority />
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
        {CATEGORIES.map(({ key, title, image, color }) => (
          <li key={key}>
            <Link
              className="category-card"
              to={`/shop?category=${key}`}
              style={{ backgroundColor: color }}
            >
              <span className="category-label">
                <strong>{title}</strong>
                <small>{countItems(key)} items</small>
              </span>
              <Picture image={image} sizes="360px" eager />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default HeroHome;
