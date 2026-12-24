import { Link } from "react-router-dom";
import { useState } from "react";
import { FiArrowRight, FiLock, FiMail } from "react-icons/fi";
import AuthLayout from "../AuthLayout/AuthLayout";
import AuthField from "../AuthLayout/AuthField";
import image from "../../assets/blog/blog-1.jpg?photo";

const LoginForm = () => {
  let [formData, setFormData] = useState({ email: "", password: "" });
  let [notice, setNotice] = useState("");

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setNotice("Sign-in isn’t connected to a server yet.");
  };

  return (
    <AuthLayout
      title="Login"
      subtitle="Welcome back. Sign in to continue."
      image={image}
      caption="Style that feels like you"
    >
      <form onSubmit={handleLoginSubmit}>
        <AuthField
          label="Email"
          icon={<FiMail />}
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />
        <AuthField
          label="Password"
          icon={<FiLock />}
          type="password"
          autoComplete="current-password"
          required
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />
        <div className="row-between">
          <Link to="/forgotPassword">Forgot password?</Link>
        </div>
        <button type="submit" className="pill-btn">
          Login
          <FiArrowRight aria-hidden="true" />
        </button>
        {notice && (
          <p className="form-notice" role="status">
            {notice}
          </p>
        )}
      </form>
      <p className="switch">
        Don&apos;t have an account? <Link to="/register">Register here</Link>
      </p>
    </AuthLayout>
  );
};

export default LoginForm;
