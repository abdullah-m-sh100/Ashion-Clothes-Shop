import "./Footer.css";

import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaHeart,
  FaInstagram,
  FaPinterest,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

import logo from "../../assets/logo-ashion-chic.png";
import pay_1 from "../../assets/payment/payment-1.png";
import pay_2 from "../../assets/payment/payment-2.png";
import pay_3 from "../../assets/payment/payment-3.png";
import pay_4 from "../../assets/payment/payment-4.png";
import pay_5 from "../../assets/payment/payment-5.png";

const LINK_GROUPS = [
  {
    title: "Quick links",
    links: [
      { to: "/", label: "Home" },
      { to: "/shop", label: "Shop" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/profile", label: "My Account" },
      { to: "/wishlist", label: "Wishlist" },
      { to: "/cart", label: "Cart" },
      { to: "/login", label: "Login" },
    ],
  },
];

// TODO: replace "#" with the real account addresses
const SOCIAL_LINKS = [
  { label: "Facebook", href: "#", icon: <FaFacebookF /> },
  { label: "Twitter", href: "#", icon: <FaTwitter /> },
  { label: "YouTube", href: "#", icon: <FaYoutube /> },
  { label: "Instagram", href: "#", icon: <FaInstagram /> },
  { label: "Pinterest", href: "#", icon: <FaPinterest /> },
];

const PAYMENTS = [
  { name: "Mastercard", image: pay_1 },
  { name: "Visa", image: pay_2 },
  { name: "Discover", image: pay_3 },
  { name: "PayPal", image: pay_4 },
  { name: "Cirrus", image: pay_5 },
];

const Footer = () => {
  return (
    <footer className="Footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="brand">
            <Link to="/">
              <img
                className="logo"
                src={logo}
                alt="Ashion Chic"
                width="156"
                height="80"
              />
            </Link>
            <p>
              Fashion for women, men and kids, plus accessories and cosmetics.
            </p>
            <ul className="social-links">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} aria-label={label}>
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {LINK_GROUPS.map(({ title, links }) => (
            <nav className="link-group" key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="newsletter">
            <h2>Newsletter</h2>
            <p>New arrivals and offers in your inbox.</p>
            <div className="input-box">
              <input type="email" placeholder="Email" aria-label="Email" />
              <button type="button">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} All rights reserved | Made with{" "}
            <FaHeart aria-label="love" /> by Abdullah Abu Shamluh
          </p>
          <ul className="payment">
            {PAYMENTS.map(({ name, image }) => (
              <li key={name}>
                <img src={image} alt={name} width="34" height="34" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
