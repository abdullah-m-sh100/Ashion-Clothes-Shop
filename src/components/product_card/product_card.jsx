import "./product_card.css";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa6";
import { LiaCheckSolid, LiaShoppingBagSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import ProductImage from "../ProductImage/ProductImage";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import { useWishlistContext } from "../../Contexts/wishlistContext/useWishlistContext";

const ProductCard = ({ product }) => {
  let { cartItems, addToCart, removeFromCart } = useCartContext();

  let { wishlistItems, addToWishlist, removeFromWishlist } =
    useWishlistContext();

  const isInCart = cartItems.some((item) => item.id === product.id);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handelClickCartBtn = () => {
    isInCart ? removeFromCart(product.id) : addToCart(product);
  };
  const handelClickWishlistBtn = () => {
    isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product);
  };

  const onSale = product.old_price != null;
  const discount = onSale
    ? Math.round((1 - product.new_price / product.old_price) * 100)
    : 0;
  const detailsPath = `/productDetails/${product.id}`;

  return (
    <div
      className={`ProductCard ${isInCart ? "in-cart" : ""} ${isInWishlist ? "in-wishlist" : ""}`}
    >
      <div className="image">
        <Link to={detailsPath}>
          <ProductImage
            product={product}
            alt={product.title}
            sizes="(max-width: 768px) 50vw, 300px"
          />
        </Link>
        {discount > 0 && <span className="sale-badge">-{discount}%</span>}
        <button
          type="button"
          className="wishlist-btn"
          aria-label={`Wishlist ${product.title}`}
          aria-pressed={isInWishlist}
          onClick={handelClickWishlistBtn}
        >
          {isInWishlist ? <FaHeart /> : <FaRegHeart />}
        </button>
        <button
          type="button"
          className="cart-btn"
          aria-label={`${isInCart ? "Remove from cart" : "Add to cart"}: ${product.title}`}
          onClick={handelClickCartBtn}
        >
          {isInCart ? <LiaCheckSolid /> : <LiaShoppingBagSolid />}
          <span className="cart-text">
            {isInCart ? "In cart" : "Add to cart"}
          </span>
        </button>
      </div>
      <Link className="card-info" to={detailsPath}>
        <p className="name">{product.title}</p>
        <div className="facts">
          <p className="price">
            <span className={onSale ? "sale" : ""}>${product.new_price}</span>
            {onSale && <del>${product.old_price}</del>}
          </p>
          <p
            className="rating"
            role="img"
            aria-label={`${product.stars} out of 5 stars, ${product.reviews} reviews`}
          >
            <FaStar />
            {product.stars} <span>({product.reviews})</span>
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
