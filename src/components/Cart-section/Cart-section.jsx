import "./Cart-section.css";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiTrash2 } from "react-icons/fi";
import CartRowProduct from "../Cart-row-Product/Cart-row-Product";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";

const CartSection = () => {
  let { cartItems, clearCart } = useCartContext();

  return (
    <div className="CartSection">
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            <CartRowProduct item={item} />
          </li>
        ))}
      </ul>
      <div className="actions">
        <Link className="pill-btn outline" to="/shop">
          <FiArrowLeft aria-hidden="true" />
          Continue shopping
        </Link>
        <button type="button" className="pill-btn outline" onClick={clearCart}>
          <FiTrash2 aria-hidden="true" />
          Clear cart
        </button>
      </div>
    </div>
  );
};

export default CartSection;
