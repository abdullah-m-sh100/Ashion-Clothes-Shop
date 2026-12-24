import { Link } from "react-router-dom";
import "./style.css";

// A page or list with nothing to show: says why, and offers the next step
export default function EmptyText({
  icon,
  title,
  text,
  linkTo = "/shop",
  linkLabel = "Browse the shop",
  as = "h2",
}) {
  const Heading = as;
  return (
    <div className="EmptyText">
      {icon && (
        <span className="icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <Heading>{title}</Heading>
      <p>{text}</p>
      <Link className="pill-btn" to={linkTo}>
        {linkLabel}
      </Link>
    </div>
  );
}
