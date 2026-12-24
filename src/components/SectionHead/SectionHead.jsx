import "./SectionHead.css";

// The heading every section uses: script eyebrow and title on the left,
// optional controls (tabs, a link) on the right
const SectionHead = ({ eyebrow, title, children }) => {
  return (
    <div className="SectionHead">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
};

export default SectionHead;
