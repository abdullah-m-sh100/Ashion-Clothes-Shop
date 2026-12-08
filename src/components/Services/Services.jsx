import "./Services.css";
import Reveal from "../Reveal/Reveal";

import { FiHeadphones, FiRefreshCcw, FiShield, FiTruck } from "react-icons/fi";

const SERVICES = [
  { title: "Free Shipping", text: "On all orders over $99", icon: <FiTruck /> },
  {
    title: "Money Back Guarantee",
    text: "If there is a problem with your item",
    icon: <FiRefreshCcw />,
  },
  {
    title: "Online Support 24/7",
    text: "Dedicated support",
    icon: <FiHeadphones />,
  },
  { title: "Secure Payment", text: "100% secure payment", icon: <FiShield /> },
];

const Services = () => {
  return (
    <section className="Services" aria-label="Our services">
      <ul>
        {SERVICES.map(({ title, text, icon }, i) => (
          <Reveal as="li" key={title} delay={i * 110}>
            <div className="service-card">
              <span className="icon" aria-hidden="true">
                {icon}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
};

export default Services;
