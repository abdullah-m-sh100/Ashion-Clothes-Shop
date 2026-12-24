import "./Wishlist-section.css";

import { FiArrowLeft, FiHeart, FiTrash2 } from "react-icons/fi";
import { useWishlistContext } from "../../Contexts/wishlistContext/useWishlistContext";
import EmptyText from "../EmptyText";
import ProductCard from "../product_card/product_card";
import { Link } from "react-router-dom";

const WishlistSection = () => {
  let { wishlistItems, clearWishlist } = useWishlistContext();

  if (wishlistItems.length === 0)
    return (
      <EmptyText
        icon={<FiHeart />}
        title="No saved items yet"
        text="Tap the heart on any product to keep it here for later."
      />
    );

  return (
    <div className="WishlistSection">
      <p className="count">
        {wishlistItems.length}{" "}
        {wishlistItems.length === 1 ? "saved item" : "saved items"}
      </p>

      <div className="cards">
        {wishlistItems.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

      <div className="actions">
        <Link className="pill-btn outline" to="/shop">
          <FiArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
        <button type="button" className="pill-btn outline" onClick={clearWishlist}>
          <FiTrash2 aria-hidden="true" />
          Clear wishlist
        </button>
      </div>
    </div>
  );
};

export default WishlistSection;
