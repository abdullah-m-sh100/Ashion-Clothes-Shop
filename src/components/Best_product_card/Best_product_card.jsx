import { FaStar } from "react-icons/fa6";
import ProductImage from "../ProductImage/ProductImage";
import "./Best_product_card.css";

const BestProductCard = ({ product }) => {
  const onSale = product.old_price != null;

  return (
    <div className="BestProductCard">
      <ProductImage product={product} sizes="88px" />
      <div className="test-info">
        <p className="name">{product.title}</p>
        <p className="price">
          <span className={onSale ? "sale" : ""}>${product.new_price}</span>
          {onSale && <del>${product.old_price}</del>}
        </p>
        <p
          className="rating"
          role="img"
          aria-label={`${product.stars} out of 5 stars`}
        >
          <FaStar />
          {product.stars}
        </p>
      </div>
    </div>
  );
};

export default BestProductCard;
