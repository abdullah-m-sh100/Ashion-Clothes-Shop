import "./Page_Tracks.css";
import { FaHome } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

import { Link } from "react-router-dom";

// `compact` shows only the breadcrumb, for pages that have their own heading
const PageTracks = ({ namePage, compact = false }) => {
  return (
    <div className={`PageTracks ${compact ? "compact" : ""}`}>
      <div className="banner">
        {!compact && <h1>{namePage}</h1>}
        <nav aria-label="Breadcrumb">
          <FaHome aria-hidden="true" />
          <Link to="/">Home</Link>
          <IoIosArrowForward aria-hidden="true" />
          <span aria-current="page">{namePage}</span>
        </nav>
      </div>
    </div>
  );
};

export default PageTracks;
