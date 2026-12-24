import { Link } from "react-router-dom";
import { FiMinus, FiPlus, FiX } from "react-icons/fi";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import ProductImage from "../ProductImage/ProductImage";
import "./Cart-row-Product.css";

const CartRowProduct = ({ item }) => {
  let { removeFromCart, incrementQuantity, decrementQuantity } =
    useCartContext();
  const detailsPath = `/productDetails/${item.id}`;

  return (
    <div className="CartRow">
      <Link className="thumb" to={detailsPath} tabIndex={-1} aria-hidden="true">
        <ProductImage product={item} sizes="92px" eager />
      </Link>

      <div className="info">
        <Link to={detailsPath}>{item.title}</Link>
        <p>
          {item.brand}, ${item.new_price}
        </p>
        {item.selectedSize && (
          <p>
            Size {item.selectedSize}, {item.selectedColor}
          </p>
        )}
      </div>

      <div className="quantity">
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.title}`}
          disabled={item.quantity <= 1}
          onClick={() => decrementQuantity(item.id)}
        >
          <FiMinus />
        </button>
        {/* the key restarts the pop animation on every change */}
        <span key={item.quantity}>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.title}`}
          onClick={() => incrementQuantity(item.id)}
        >
          <FiPlus />
        </button>
      </div>

      <p className="total">${(item.new_price * item.quantity).toFixed(2)}</p>

      <button
        type="button"
        className="remove"
        aria-label={`Remove ${item.title}`}
        onClick={() => removeFromCart(item.id)}
      >
        <FiX />
      </button>
    </div>
  );
};

export default CartRowProduct;
