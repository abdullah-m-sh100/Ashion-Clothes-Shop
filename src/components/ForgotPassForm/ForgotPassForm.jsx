import { Link } from "react-router-dom";
import { useState } from "react";
import { FiMail, FiSend } from "react-icons/fi";
import AuthLayout from "../AuthLayout/AuthLayout";
import AuthField from "../AuthLayout/AuthField";
import image from "../../assets/blog/blog-1.jpg?photo";

const ForgotPassForm = () => {
  let [notice, setNotice] = useState("");

  return (
    <AuthLayout
      title="Forgot password"
      subtitle="Enter your email address to receive a password reset link."
      image={image}
      caption="We all forget sometimes"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setNotice("Password reset isn’t connected yet, so no email was sent.");
        }}
      >
        <AuthField
          label="Email"
          icon={<FiMail />}
          type="email"
          autoComplete="email"
          required
        />
        <button type="submit" className="pill-btn">
          Send reset link
          <FiSend aria-hidden="true" />
        </button>
        {notice && (
          <p className="form-notice" role="status">
            {notice}
          </p>
        )}
      </form>
      <p className="switch">
        Remembered your password? <Link to="/login">Login here</Link>
      </p>
    </AuthLayout>
  );
};

export default ForgotPassForm;
