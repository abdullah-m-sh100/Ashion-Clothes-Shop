import "./Reveal.css";
import { useEffect, useRef, useState } from "react";

// Fades its content in the first time it scrolls into view. Meant for whole
// sections further down a page, not for single cards or anything at the top.
const Reveal = ({ as = "div", className = "", children }) => {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`Reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
