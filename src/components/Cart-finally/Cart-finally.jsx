import { useState } from "react";
import { FiArrowRight, FiTag } from "react-icons/fi";
import "./Cart-finally.css";
import Reveal from "../Reveal/Reveal";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";

const CartFinally = () => {
  let { cartItems } = useCartContext();
  const [notice, setNotice] = useState("");
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.new_price * item.quantity,
    0,
  );

  return (
    <Reveal as="aside" from="right" className="CartFinally">
      <div className="summary">
        <h2>Cart total</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setNotice("Coupon codes aren’t connected yet.");
          }}
        >
          <FiTag aria-hidden="true" />
          <input
            type="text"
            placeholder="Coupon code"
            aria-label="Coupon code"
            required
          />
          <button type="submit">Apply</button>
        </form>

        <div className="row">
          <p>Subtotal</p>
          <p>${subtotal.toFixed(2)}</p>
        </div>
        <div className="row total">
          <p>Total</p>
          <p key={subtotal}>${subtotal.toFixed(2)}</p>
        </div>

        <button
          type="button"
          className="pill-btn"
          onClick={() => setNotice("Checkout isn’t connected yet.")}
        >
          Proceed to checkout
          <FiArrowRight aria-hidden="true" />
        </button>

        {notice && (
          <p className="form-notice" role="status">
            {notice}
          </p>
        )}
      </div>
    </Reveal>
  );
};

export default CartFinally;
