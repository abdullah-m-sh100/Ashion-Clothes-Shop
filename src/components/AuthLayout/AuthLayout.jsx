import "./AuthLayout.css";
import Picture from "../Picture/Picture";

// Photo on one side, form on the other; shared by the account pages
const AuthLayout = ({ title, subtitle, image, caption, children }) => {
  return (
    <div className="AuthLayout">
      <div className="card">
        <div className="visual">
          <Picture
            image={image}
            sizes="(max-width: 768px) 100vw, 480px"
            priority
          />
          <p>{caption}</p>
        </div>
        <div className="content">
          <h1>{title}</h1>
          <p className="subtitle">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
