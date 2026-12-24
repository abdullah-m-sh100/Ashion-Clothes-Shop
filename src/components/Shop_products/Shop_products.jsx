import "./Shop_products.css";
import ProductCard from "../product_card/product_card";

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
      {currentProducts.map((prod) => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  );
};

export default ShopProducts;
