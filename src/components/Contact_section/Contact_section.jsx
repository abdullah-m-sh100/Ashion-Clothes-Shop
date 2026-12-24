import { lazy, Suspense, useEffect, useRef, useState } from "react";
import "./Contact_section.css";
import { FiHeadphones, FiMapPin, FiPhone, FiSend } from "react-icons/fi";

const Map = lazy(() => import("../Map/Map"));

const INFO = [
  {
    title: "Address",
    lines: ["160 Pennsylvania Ave NW, Washington, Castle, PA 16101-5161"],
    icon: <FiMapPin />,
  },
  { title: "Phone", lines: ["125-711-811", "125-668-886"], icon: <FiPhone /> },
  {
    title: "Support",
    lines: ["Support.photography@gmail.com"],
    icon: <FiHeadphones />,
  },
];

// The map brings its own library and tiles, so it waits until it is close to
// the screen
const LazyMap = () => {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="map-card">
      {near && (
        <Suspense fallback={null}>
          <Map />
        </Suspense>
      )}
    </div>
  );
};

const ContactSection = () => {
  const [notice, setNotice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(
      "This form isn’t connected to a server yet, so your message was not sent.",
    );
  };

  return (
    <div className="ContactSection">
      <ul className="info">
        {INFO.map(({ title, lines, icon }) => (
          <li key={title}>
            <span className="icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h2>{title}</h2>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </li>
        ))}
      </ul>

      <div className="columns">
        <section className="send-message">
          <h2>Send us a message</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" aria-label="Name" required />
            <input
              type="email"
              placeholder="Email"
              aria-label="Email"
              required
            />
            <input
              type="text"
              placeholder="Website (optional)"
              aria-label="Website"
              className="wide"
            />
            <textarea
              placeholder="Message"
              aria-label="Message"
              rows="6"
              className="wide"
              required
            />
            <button type="submit" className="pill-btn">
              Send message
              <FiSend aria-hidden="true" />
            </button>
            {notice && (
              <p className="form-notice wide" role="status">
                {notice}
              </p>
            )}
          </form>
        </section>

        <LazyMap />
      </div>
    </div>
  );
};

export default ContactSection;
