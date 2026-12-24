import "./Discount_home.css";

import discount from "../../assets/discount.jpg?photo";
import Picture from "../Picture/Picture";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "../Reveal/Reveal";

// Edit these two lines for each new offer
const SALE_TITLE = "Summer 2025";
const SALE_END = new Date("2026-12-31T23:59:59").getTime();

const timeLeft = () => Math.max(0, SALE_END - Date.now());

const Countdown = () => {
  const [remaining, setRemaining] = useState(timeLeft);

  useEffect(() => {
    const timer = setInterval(() => setRemaining(timeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (remaining === 0) return <p className="ended">This offer has ended</p>;

  const seconds = Math.floor(remaining / 1000);
  const units = [
    ["Days", Math.floor(seconds / 86400)],
    ["Hours", Math.floor(seconds / 3600) % 24],
    ["Min", Math.floor(seconds / 60) % 60],
    ["Sec", seconds % 60],
  ];

  return (
    <div className="timer" role="timer" aria-label="Time left in the sale">
      {units.map(([label, value]) => (
        <div key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

const DiscountHome = () => {
  return (
    <Reveal as="section" className="DiscountHome">
      <div className="card">
        <Picture image={discount} sizes="(max-width: 992px) 100vw, 616px" />
        <div className="content">
          <h2>{SALE_TITLE}</h2>
          <p className="sale">
            Sale <span>50%</span>
          </p>
          <Countdown />
          <Link className="pill-btn light shop-link" to="/shop">
            Shop now
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
};

export default DiscountHome;
