import "./SearchDialog.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LiaCheckSolid,
  LiaSearchSolid,
  LiaShoppingBagSolid,
} from "react-icons/lia";
import { IoCloseSharp } from "react-icons/io5";
import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import { data } from "../../mock/data";
import ProductImage from "../ProductImage/ProductImage";

// Shown before the shopper types anything
const POPULAR = data.filter((item) => item.isBestSeller || item.isHotTrend);

// Open it with ref.current.showModal()
const SearchDialog = ({ ref }) => {
  const [query, setQuery] = useState("");
  const { cartItems, addToCart, removeFromCart } = useCartContext();

  const term = query.trim().toLowerCase();
  const results = term
    ? data.filter((item) => item.title.toLowerCase().includes(term))
    : POPULAR;

  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      className="SearchDialog"
      aria-label="Search products"
      onClose={() => setQuery("")}
      onClick={(e) => {
        // A click that targets the dialog itself landed on the backdrop
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="panel">
        <div className="search-bar">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <LiaSearchSolid aria-hidden="true" />
            <input
              type="search"
              placeholder="Looking for a product?"
              aria-label="Search products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <button
            type="button"
            className="close-btn"
            aria-label="Close search"
            onClick={close}
          >
            <IoCloseSharp />
          </button>
        </div>

        <div className="results">
          <p className="summary" aria-live="polite">
            {term
              ? `${results.length} ${results.length === 1 ? "result" : "results"}`
              : "Popular right now"}
          </p>

          {results.length === 0 ? (
            <div className="no-match">
              <LiaSearchSolid aria-hidden="true" />
              <p>No products match “{query.trim()}”</p>
              <Link to="/shop" onClick={close}>
                Browse all products
              </Link>
            </div>
          ) : (
            <ul>
              {results.map((item) => {
                const isInCart = cartItems.some((c) => c.id === item.id);
                return (
                  <li key={item.id}>
                    <Link to={`/productDetails/${item.id}`} onClick={close}>
                      <ProductImage product={item} sizes="66px" />
                      <span className="info">
                        <span className="name">{item.title}</span>
                        <span className="brand">{item.brand}</span>
                        <span className="price">
                          <strong>${item.new_price}</strong>
                          {item.old_price != null && (
                            <del>${item.old_price}</del>
                          )}
                        </span>
                      </span>
                    </Link>
                    <button
                      type="button"
                      className={`cart-btn ${isInCart ? "in-cart" : ""}`}
                      aria-label={`${isInCart ? "Remove from cart" : "Add to cart"}: ${item.title}`}
                      onClick={() =>
                        isInCart ? removeFromCart(item.id) : addToCart(item)
                      }
                    >
                      {isInCart ? <LiaCheckSolid /> : <LiaShoppingBagSolid />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default SearchDialog;
