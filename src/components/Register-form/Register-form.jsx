import { Link } from "react-router-dom";
import { useState } from "react";
import { FiArrowRight, FiLock, FiMail, FiUser } from "react-icons/fi";
import AuthLayout from "../AuthLayout/AuthLayout";
import AuthField from "../AuthLayout/AuthField";
import image from "../../assets/blog/blog-6.jpg?photo";

const RegisterForm = () => {
  let [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });
  let [warning, setWarning] = useState("");
  let [notice, setNotice] = useState("");

  const update = (field) => (e) => {
    const value = field === "agree" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [field]: value });
    setWarning("");
    setNotice("");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setWarning("The two passwords do not match.");
    } else if (!formData.agree) {
      setWarning("Please accept the Terms & Conditions.");
    } else {
      setNotice(
        "Registration isn’t connected to a server yet, so no account was created.",
      );
    }
  };

  return (
    <AuthLayout
      title="Register"
      subtitle="Create your account in a minute."
      image={image}
      caption="Join the Ashion family"
    >
      <form onSubmit={handleRegisterSubmit}>
        <AuthField
          label="Full name"
          icon={<FiUser />}
          autoComplete="name"
          required
          value={formData.fullName}
          onChange={update("fullName")}
        />
        <AuthField
          label="Email"
          icon={<FiMail />}
          type="email"
          autoComplete="email"
          required
          value={formData.email}
          onChange={update("email")}
        />
        <AuthField
          label="Password"
          icon={<FiLock />}
          type="password"
          autoComplete="new-password"
          required
          value={formData.password}
          onChange={update("password")}
        />
        <AuthField
          label="Confirm password"
          icon={<FiLock />}
          type="password"
          autoComplete="new-password"
          required
          value={formData.confirmPassword}
          onChange={update("confirmPassword")}
        />
        <label className="agree">
          <input
            type="checkbox"
            checked={formData.agree}
            onChange={update("agree")}
          />
          I agree to the Terms &amp; Conditions
        </label>
        <button type="submit" className="pill-btn">
          Register
          <FiArrowRight aria-hidden="true" />
        </button>
        {warning && (
          <p className="error" role="alert">
            {warning}
          </p>
        )}
        {notice && (
          <p className="form-notice" role="status">
            {notice}
          </p>
        )}
      </form>
      <p className="switch">
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterForm;
