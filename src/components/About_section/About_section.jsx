import { Link } from "react-router-dom";
import { FiAward, FiHeart, FiRefreshCw, FiUsers } from "react-icons/fi";
import Reveal from "../Reveal/Reveal";
import storyImg from "../../assets/blog/blog-5.jpg";
import shoppingImg from "../../assets/blog/blog-3.jpg";
import detailImg from "../../assets/blog/blog-8.jpg";
import "./About_section.css";

const VALUES = [
  {
    title: "Quality",
    text: "We source materials from trusted suppliers to ensure durability and comfort.",
    icon: <FiAward />,
  },
  {
    title: "Sustainability",
    text: "Committed to eco-friendly practices, we strive to reduce our environmental footprint.",
    icon: <FiRefreshCw />,
  },
  {
    title: "Inclusivity",
    text: "Our collections cater to diverse tastes, sizes, and styles.",
    icon: <FiUsers />,
  },
  {
    title: "Customer Satisfaction",
    text: "Your happiness is our priority, with seamless shopping and support.",
    icon: <FiHeart />,
  },
];

const AboutSection = () => {
  return (
    <div className="AboutSection">
      <section className="split">
        <Reveal from="left">
          <p className="eyebrow">Who we are</p>
          <h2>About Ashion</h2>
          <p>
            Welcome to Ashion, your one-stop destination for fashion that blends
            style, quality, and affordability. Founded with a passion for
            bringing the latest trends to your wardrobe, we offer a curated
            selection of clothing, accessories, and cosmetics for women, men,
            and kids.
          </p>
          <p>
            Our mission is to empower everyone to express their unique style
            through high-quality products that don&apos;t break the bank. At
            Ashion, we believe fashion is more than just clothing—it&apos;s a
            way to celebrate individuality and confidence.
          </p>
        </Reveal>
        <Reveal from="right" className="collage">
          <img src={storyImg} alt="" />
          <img src={shoppingImg} alt="" />
        </Reveal>
      </section>

      <section>
        <Reveal className="head">
          <p className="eyebrow">What we stand for</p>
          <h2>Our values</h2>
        </Reveal>
        <ul className="values">
          {VALUES.map(({ title, text, icon }, i) => (
            <Reveal as="li" key={title} delay={i * 120}>
              <div className="value-card">
                <span className="icon" aria-hidden="true">
                  {icon}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="split">
        <Reveal from="left" className="story-image">
          <img src={detailImg} alt="" loading="lazy" />
        </Reveal>
        <Reveal from="right">
          <p className="eyebrow">Since 2020</p>
          <h2>Our story</h2>
          <p>
            Since our inception in 2020, Ashion has grown from a small boutique
            to a global online retailer. Inspired by the vibrant fashion scenes
            of major cities, our team of designers and curators work tirelessly
            to bring you collections that are both timeless and on-trend.
          </p>
          <p>Join us on this journey to redefine fashion, one outfit at a time.</p>
        </Reveal>
      </section>

      <Reveal as="section" from="zoom" className="why">
        <h2>Why shop with us?</h2>
        <p>
          At Ashion, we offer free shipping on orders over $99, hassle-free
          returns, and 24/7 customer support. Explore our collections today and
          discover why thousands of customers trust us for their fashion needs.
        </p>
        <Link className="pill-btn" to="/shop">
          Shop now
        </Link>
      </Reveal>
    </div>
  );
};

export default AboutSection;
