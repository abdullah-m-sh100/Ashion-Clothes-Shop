import "./BestProduct.css";
import { Link } from "react-router-dom";
import BestProductCard from "../Best_product_card/Best_product_card";
import { data } from "../../mock/data";
import Reveal from "../Reveal/Reveal";
import SectionHead from "../SectionHead/SectionHead";

const COLUMNS = [
  { title: "Hot trend", flag: "isHotTrend" },
  { title: "Best sellers", flag: "isBestSeller" },
  { title: "Featured", flag: "isFeature" },
];

const BestProduct = () => {
  return (
    <Reveal as="section" className="BestProduct">
      <SectionHead eyebrow="Top picks" title="Trending now" />
      <div className="columns">
        {COLUMNS.map(({ title, flag }) => (
          <div key={flag}>
            <h3>{title}</h3>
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
          </div>
        ))}
      </div>
    </Reveal>
  );
};

export default BestProduct;
