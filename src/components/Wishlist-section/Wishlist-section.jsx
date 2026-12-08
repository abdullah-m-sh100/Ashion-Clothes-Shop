import "./Wishlist-section.css";

import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import { useWishlistContext } from "../../Contexts/wishlistContext/useWishlistContext";
import EmptyText from "../EmptyText";
import ProductCard from "../product_card/product_card";
import Reveal from "../Reveal/Reveal";
import { Link } from "react-router-dom";

const WishlistSection = () => {
  let { wishlistItems, clearWishlist } = useWishlistContext();

  if (wishlistItems.length === 0) return <EmptyText pageName="Wishlist" />;

  return (
    <div className="WishlistSection">
      <p className="count">
        {wishlistItems.length}{" "}
        {wishlistItems.length === 1 ? "saved item" : "saved items"}
      </p>

      <div className="cards">
        {wishlistItems.map((item, index) => (
          <Reveal key={item.id} from="zoom" delay={(index % 4) * 100}>
            <ProductCard product={item} />
          </Reveal>
        ))}
      </div>

      <Reveal className="actions">
        <Link className="pill-btn outline" to="/shop">
          <FiArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
        <button type="button" className="pill-btn" onClick={clearWishlist}>
          <FiTrash2 aria-hidden="true" />
          Clear wishlist
        </button>
      </Reveal>
    </div>
  );
};

export default WishlistSection;
