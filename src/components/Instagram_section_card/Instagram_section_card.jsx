import "./Instagram_section_card.css";
import { FaInstagram } from "react-icons/fa";
import Picture from "../Picture/Picture";

const InstagramSectionCard = ({ image }) => {
  return (
    // TODO: replace "#" with the post's Instagram address
    <a className="InstagramSectionCard" href="#" aria-label="Instagram post">
      <Picture image={image} sizes="(max-width: 992px) 33vw, 195px" />
      <span className="InstagramSectionCard-text">
        <FaInstagram />
      </span>
    </a>
  );
};

export default InstagramSectionCard;
