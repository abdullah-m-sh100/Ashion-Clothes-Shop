import "./BestProduct.css";
import { Link } from "react-router-dom";
import { FiAward, FiStar, FiTrendingUp } from "react-icons/fi";
import BestProductCard from "../Best_product_card/Best_product_card";
import { data } from "../../mock/data";
import Reveal from "../Reveal/Reveal";
import SectionHead from "../SectionHead/SectionHead";

const COLUMNS = [
  { title: "Hot Trend", flag: "isHotTrend", icon: <FiTrendingUp /> },
  { title: "Best seller", flag: "isBestSeller", icon: <FiAward /> },
  { title: "Feature", flag: "isFeature", icon: <FiStar /> },
];

const BestProduct = () => {
  return (
    <section className="BestProduct">
      <SectionHead eyebrow="Top picks" title="Trending now" />
      <div className="columns">
        {COLUMNS.map(({ title, flag, icon }, i) => (
          <Reveal className="coll" key={flag} delay={i * 130}>
            <h3>
              <span className="icon" aria-hidden="true">
                {icon}
              </span>
              {title}
            </h3>
            <ul className="all-cards">
              {data
                .filter((item) => item[flag])
                .map((product) => (
                  <li key={product.id}>
                    <Link to={`/productDetails/${product.id}`}>
                      <BestProductCard product={product} />
                    </Link>
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default BestProduct;
