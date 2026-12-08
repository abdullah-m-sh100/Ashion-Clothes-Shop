import { FaRegStar, FaStar } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import "./Best_product_card.css";

const BestProductCard = ({ product }) => {
  const onSale = product.old_price != null;

  return (
    <div className="BestProductCard">
      <img src={product.image} alt="" loading="lazy" />
      <div className="test-info">
        <p className="name">{product.title}</p>
        <div
          className="stars"
          role="img"
          aria-label={`${product.stars} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, i) =>
            i < product.stars ? <FaStar key={i} /> : <FaRegStar key={i} />,
          )}
        </div>
        <div className="price">
          <span className={onSale ? "sale" : ""}>${product.new_price}</span>
          {onSale && <del>${product.old_price}</del>}
        </div>
      </div>
      <FiArrowUpRight className="arrow" aria-hidden="true" />
    </div>
  );
};

export default BestProductCard;
