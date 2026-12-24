import "./Services.css";

import { FiHeadphones, FiRefreshCcw, FiShield, FiTruck } from "react-icons/fi";

const SERVICES = [
  { title: "Free shipping", text: "On all orders over $99", icon: <FiTruck /> },
  {
    title: "Money back guarantee",
    text: "If there is a problem with your item",
    icon: <FiRefreshCcw />,
  },
  {
    title: "Online support 24/7",
    text: "Dedicated support",
    icon: <FiHeadphones />,
  },
  { title: "Secure payment", text: "100% secure payment", icon: <FiShield /> },
];

const Services = () => {
  return (
    <section className="Services" aria-label="Our services">
      <ul>
        {SERVICES.map(({ title, text, icon }) => (
          <li key={title}>
            <span className="icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Services;
