import "./AnimatedBackground.css";
import { FiHeart, FiShoppingBag, FiStar, FiTag } from "react-icons/fi";

const SHAPES = [
  <FiHeart />,
  <FiShoppingBag />,
  <FiStar />,
  <FiTag />,
  <FiStar />,
  <FiHeart />,
  <FiShoppingBag />,
  <FiTag />,
];

// Decorative layer behind the page content
const AnimatedBackground = () => {
  return (
    <div className="AnimatedBackground" aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      {SHAPES.map((shape, i) => (
        <span className="shape" key={i}>
          {shape}
        </span>
      ))}
    </div>
  );
};

export default AnimatedBackground;
