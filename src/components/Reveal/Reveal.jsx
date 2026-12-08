import "./Reveal.css";
import { useEffect, useRef, useState } from "react";

// Animates its content in the first time it scrolls into view.
// `from` is the direction it arrives from: up, left, right or zoom.
const Reveal = ({
  as = "div",
  from = "up",
  delay = 0,
  className = "",
  children,
}) => {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -30px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`Reveal from-${from} ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
