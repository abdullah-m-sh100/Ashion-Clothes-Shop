import "./ProductDetails_section.css";

import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaRegStar, FaStar } from "react-icons/fa6";
import {
  FiCheck,
  FiMinus,
  FiPlus,
  FiShoppingBag,
} from "react-icons/fi";
import ProductImage from "../ProductImage/ProductImage";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import { useWishlistContext } from "../../Contexts/wishlistContext/useWishlistContext";
import { COLORS } from "../Shop_section/shopFilters";

// "Black/White" is drawn as a two-tone dot
const swatch = (name) => {
  const tones = name.split("/").map((part) => {
    const family = COLORS.find((c) =>
      c.words.some((word) => part.toLowerCase().includes(word)),
    );
    return family ? family.swatch : "#cccccc";
  });
  return tones.length > 1
    ? `linear-gradient(135deg, ${tones[0]} 50%, ${tones[1]} 50%)`
    : tones[0];
};

const ProductDetailsSection = ({ product }) => {
  let { cartItems, removeFromCart, changeQuantity, addToCart } =
    useCartContext();
  let { wishlistItems, addToWishlist, removeFromWishlist } =
    useWishlistContext();

  const { sizes, colors, description, material, fit, care } = product.details;
  const cartItem = cartItems.find((item) => item.id === product.id);
  const isInCart = Boolean(cartItem);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const [pickedSize, setPickedSize] = useState(
    sizes.length === 1 ? sizes[0] : "",
  );
  const [pickedColor, setPickedColor] = useState(colors[0]);
  const [pickedQuantity, setPickedQuantity] = useState(1);
  const [warning, setWarning] = useState("");

  // Once the product is in the cart, the cart is the source of truth
  const size = isInCart ? cartItem.selectedSize : pickedSize;
  const color = isInCart ? cartItem.selectedColor : pickedColor;
  const quantity = isInCart ? cartItem.quantity : pickedQuantity;

  const onSale = product.old_price != null;
  const discount = onSale
    ? Math.round((1 - product.new_price / product.old_price) * 100)
    : 0;

  const setQuantity = (value) => {
    const next = Math.max(1, value);
    if (isInCart) changeQuantity(product.id, next);
    else setPickedQuantity(next);
  };

  const handleCartClick = () => {
    if (isInCart) {
      removeFromCart(product.id);
    } else if (!pickedSize) {
      setWarning("Please choose a size first.");
    } else {
      addToCart({
        ...product,
        selectedSize: pickedSize,
        selectedColor: pickedColor,
      });
      changeQuantity(product.id, pickedQuantity);
    }
  };

  return (
    <div className="ProductDetailsSection">
      <div className="photo">
        <ProductImage
          product={product}
          alt={product.title}
          sizes="(max-width: 900px) 100vw, 400px"
          priority
        />
      </div>

      <div className="info">
        <p className="brand">{product.brand}</p>
        <h1>{product.title}</h1>

        <div className="rating">
          <span role="img" aria-label={`${product.stars} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) =>
              i < product.stars ? <FaStar key={i} /> : <FaRegStar key={i} />,
            )}
          </span>
          <p>{product.reviews} reviews</p>
        </div>

        <div className="price">
          <p className={onSale ? "sale" : ""}>${product.new_price}</p>
          {onSale && <del>${product.old_price}</del>}
          {discount > 0 && <span>-{discount}%</span>}
        </div>

        <p className="description">{description}</p>

        <fieldset disabled={isInCart}>
          <legend>
            Color: <strong>{color || "—"}</strong>
          </legend>
          <div className="colors">
            {colors.map((name) => (
              <button
                type="button"
                key={name}
                title={name}
                aria-label={name}
                aria-pressed={color === name}
                style={{ background: swatch(name) }}
                onClick={() => setPickedColor(name)}
              />
            ))}
          </div>
        </fieldset>

        <fieldset disabled={isInCart}>
          <legend>
            Size: <strong>{size || "choose one"}</strong>
          </legend>
          <div className="sizes">
            {sizes.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={size === name}
                onClick={() => {
                  setPickedSize(name);
                  setWarning("");
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="buy">
          <div className="quantity">
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => setQuantity(quantity - 1)}
            >
              <FiMinus />
            </button>
            <span key={quantity}>{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity(quantity + 1)}
            >
              <FiPlus />
            </button>
          </div>

          <button
            type="button"
            className={`pill-btn add-to-cart ${isInCart ? "in-cart" : ""}`}
            onClick={handleCartClick}
          >
            {isInCart ? <FiCheck /> : <FiShoppingBag />}
            {isInCart ? "Remove from cart" : "Add to cart"}
          </button>

          <button
            type="button"
            className="wishlist"
            aria-label="Wishlist"
            aria-pressed={isInWishlist}
            onClick={() =>
              isInWishlist
                ? removeFromWishlist(product.id)
                : addToWishlist(product)
            }
          >
            {isInWishlist ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>

        {warning && (
          <p className="warning" role="alert">
            {warning}
          </p>
        )}
        {isInCart && (
          <p className="in-cart-note" role="status">
            In your cart. <Link to="/cart">View cart</Link>. To change the size or
            color, remove it first.
          </p>
        )}

        <div className="extra">
          <details>
            <summary>Product details</summary>
            <dl>
              <dt>Material</dt>
              <dd>{material}</dd>
              <dt>Fit</dt>
              <dd>{fit}</dd>
            </dl>
          </details>
          <details>
            <summary>Care instructions</summary>
            <p>{care}</p>
          </details>
        </div>

        <p className="shipping">
          Free shipping on orders over $99, with a money back guarantee.
        </p>
      </div>
    </div>
  );
};

export default ProductDetailsSection;
