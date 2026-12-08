import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./Advertising.css";
import Reveal from "../Reveal/Reveal";

const Advertising = () => {
  return (
    <Reveal as="section" from="zoom" className="Advertising">
      <div className="banner">
        <div className="Advertising-texts">
          <p>The Chloe Collection</p>
          <h2>The Project Jacket</h2>
          <Link className="pill-btn" to="/shop">
            Shop now
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
};

export default Advertising;
