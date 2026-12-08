import "./AuthLayout.css";
import Reveal from "../Reveal/Reveal";

// Photo on one side, form on the other; shared by the account pages
const AuthLayout = ({ title, subtitle, image, caption, children }) => {
  return (
    <div className="AuthLayout">
      <div className="card">
        <Reveal from="left" className="visual">
          <img src={image} alt="" />
          <p>{caption}</p>
        </Reveal>
        <Reveal from="right" className="content">
          <h1>{title}</h1>
          <p className="subtitle">{subtitle}</p>
          {children}
        </Reveal>
      </div>
    </div>
  );
};

export default AuthLayout;
