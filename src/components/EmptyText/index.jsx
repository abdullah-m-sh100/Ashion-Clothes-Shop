import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import "./style.css";

export default function EmptyText({ pageName }) {
  return (
    <div className="EmptyText">
      <span className="icon" aria-hidden="true">
        {pageName === "Wishlist" ? <FiHeart /> : <FiShoppingBag />}
      </span>
      <h2>{pageName} is empty</h2>
      <p>Add products you like and they will show up here.</p>
      <Link className="pill-btn" to="/shop">
        Start shopping
      </Link>
    </div>
  );
}
