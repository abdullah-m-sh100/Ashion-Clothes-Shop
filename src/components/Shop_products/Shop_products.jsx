import "./Shop_products.css";
import ProductCard from "../product_card/product_card";
import Reveal from "../Reveal/Reveal";

const ShopProducts = ({ currentProducts, onReset }) => {
  if (currentProducts.length === 0) {
    return (
      <div className="empty-dev">
        <h2>No products match these filters</h2>
        <button type="button" className="pill-btn" onClick={onReset}>
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div className="ShopProducts">
      {currentProducts.map((prod, index) => (
        <Reveal key={prod.id} delay={(index % 3) * 100}>
          <ProductCard product={prod} />
        </Reveal>
      ))}
    </div>
  );
};

export default ShopProducts;
