import { useId, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const AuthField = ({ label, icon, type = "text", ...inputProps }) => {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="control">
        <span aria-hidden="true">{icon}</span>
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
          >
            {show ? <FiEyeOff /> : <FiEye />}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthField;
