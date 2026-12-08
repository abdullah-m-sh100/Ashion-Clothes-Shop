import "./Navbar.css";
// @ts-ignore
import logo from "../../assets/logo-ashion-chic.png";

import { LiaSearchSolid, LiaShoppingBagSolid } from "react-icons/lia";
import { IoCloseSharp, IoHeartOutline } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { TbUserCircle } from "react-icons/tb";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import SearchDialog from "../SearchDialog/SearchDialog";

import { useCartContext } from "../../Contexts/cartContext/useCartContext";
import { useWishlistContext } from "../../Contexts/wishlistContext/useWishlistContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
];

const IconLink = ({ to, label, count, children }) => (
  <NavLink
    className="icon-link"
    to={to}
    aria-label={count > 0 ? `${label}, ${count} items` : label}
  >
    {children}
    {count > 0 && (
      <span className="badge" aria-hidden="true">
        {count}
      </span>
    )}
  </NavLink>
);

const Navbar = () => {
  let { cartItems } = useCartContext();
  let { wishlistItems } = useWishlistContext();

  const drawerRef = useRef(null);
  const searchRef = useRef(null);
  let [menuOpen, setMenuOpen] = useState(false);
  const user = false;

  const openMenu = () => {
    drawerRef.current.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => drawerRef.current.close();

  // The drawer is modal, so close it when the screen grows to the desktop layout
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 992.02px)");
    const handleChange = () => {
      if (desktop.matches) drawerRef.current?.close();
    };
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  const account = user ? (
    <NavLink className="icon-link" to="/profile" aria-label="Profile">
      <TbUserCircle />
    </NavLink>
  ) : (
    <>
      <NavLink className="login-link" to="/login" onClick={closeMenu}>
        Login
      </NavLink>
      <NavLink className="register-link" to="/register" onClick={closeMenu}>
        Register
      </NavLink>
    </>
  );

  return (
    <>
      <header className="Navbar">
        <div className="navbar-inner">
          <Link className="logo" to="/">
            <img src={logo} alt="Ashion Chic" width="105" height="54" />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <ul>
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <NavLink className="nav-link" to={to}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="actions">
            <button
              type="button"
              className="icon-link"
              aria-label="Search"
              aria-haspopup="dialog"
              onClick={() => searchRef.current.showModal()}
            >
              <LiaSearchSolid />
            </button>
            <IconLink
              to="/wishlist"
              label="Wishlist"
              count={wishlistItems.length}
            >
              <IoHeartOutline />
            </IconLink>
            <IconLink to="/cart" label="Cart" count={cartItems.length}>
              <LiaShoppingBagSolid />
            </IconLink>
            <div className="account">{account}</div>
            <button
              type="button"
              className="icon-link menu-button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="nav-drawer"
              onClick={openMenu}
            >
              <FaBars />
            </button>
          </div>
        </div>

        {/*--------------------
         - sm screen nav -
        ---------------------*/}
        <dialog
          ref={drawerRef}
          id="nav-drawer"
          className="nav-drawer"
          aria-label="Menu"
          onClose={() => setMenuOpen(false)}
          onClick={(e) => {
            // A click that targets the dialog itself landed on the backdrop
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <div className="drawer-sheet">
            <div className="drawer-head">
              <img src={logo} alt="Ashion Chic" width="105" height="54" />
              <button
                type="button"
                className="icon-link"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <IoCloseSharp />
              </button>
            </div>
            <nav aria-label="Mobile">
              <ul>
                {NAV_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink className="nav-link" to={to} onClick={closeMenu}>
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="account">{account}</div>
          </div>
        </dialog>
      </header>
      <SearchDialog ref={searchRef} />
    </>
  );
};

export default Navbar;
