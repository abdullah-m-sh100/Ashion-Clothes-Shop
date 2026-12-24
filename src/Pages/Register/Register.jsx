import Navbar from "../../components/Navbar/Navbar";
import RegisterForm from "../../components/Register-form/Register-form";

import { usePageTitle } from "../../hooks/usePageTitle";

const Register = () => {
  usePageTitle("Ashion - Register");
  return (
    <div className="Register">
      <Navbar />
      <RegisterForm />
    </div>
  );
};

export default Register;
