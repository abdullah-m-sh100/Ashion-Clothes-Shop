import "./SectionHead.css";
import Reveal from "../Reveal/Reveal";

// The heading every section uses: script eyebrow, bold title, optional extra
const SectionHead = ({ eyebrow, title, children }) => {
  return (
    <Reveal className="SectionHead">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
};

export default SectionHead;
