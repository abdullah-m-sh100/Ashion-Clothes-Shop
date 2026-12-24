import Navbar from "../../components/Navbar/Navbar";

import { usePageTitle } from "../../hooks/usePageTitle";

import LoginForm from "../../components/Login_form/Login_form";

const Login = () => {
  usePageTitle("Ashion - Login");
  return (
    <div className="Login">
      <Navbar />
      <LoginForm />
    </div>
  );
};

export default Login;
