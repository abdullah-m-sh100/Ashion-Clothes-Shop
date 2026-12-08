import { useState } from "react";
import "./Contact_section.css";
import { FiHeadphones, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import Reveal from "../Reveal/Reveal";
import Map from "../Map/Map";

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
        {INFO.map(({ title, lines, icon }, i) => (
          <Reveal as="li" key={title} delay={i * 120}>
            <div className="info-card">
              <span className="icon" aria-hidden="true">
                {icon}
              </span>
              <h2>{title}</h2>
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="columns">
        <Reveal from="left" className="send-message">
          <p className="eyebrow">Say hello</p>
          <h2>Send message</h2>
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
        </Reveal>

        <Reveal from="right" className="map-card">
          <Map />
        </Reveal>
      </div>
    </div>
  );
};

export default ContactSection;
