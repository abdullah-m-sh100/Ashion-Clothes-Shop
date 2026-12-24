import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import "./Advertising.css";
import Picture from "../Picture/Picture";
import Reveal from "../Reveal/Reveal";
import bannerImg from "../../assets/banner/banner-1.jpg?banner";

const Advertising = () => {
  return (
    <Reveal as="section" className="Advertising">
      <div className="banner">
        <Picture image={bannerImg} sizes="(max-width: 992px) 900px, 1232px" />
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
