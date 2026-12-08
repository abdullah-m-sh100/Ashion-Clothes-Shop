import "./Instagram_section_card.css";
import { FaInstagram } from "react-icons/fa";

const InstagramSectionCard = ({ image }) => {
  return (
    // TODO: replace "#" with the post's Instagram address
    <a className="InstagramSectionCard" href="#" aria-label="Instagram post">
      <img src={image} alt="" loading="lazy" />
      <span className="InstagramSectionCard-text">
        <FaInstagram />
      </span>
    </a>
  );
};

export default InstagramSectionCard;
