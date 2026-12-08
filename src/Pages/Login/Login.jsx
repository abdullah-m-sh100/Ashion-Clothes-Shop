import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import AnimatedBackground from "../../components/AnimatedBackground/AnimatedBackground";

import { Helmet } from "react-helmet-async";

import LoginForm from "../../components/Login_form/Login_form";

const Login = () => {
  return (
    <div className="Login">
      <Helmet>
        <title>Ashion - Login</title>
      </Helmet>
      <AnimatedBackground />
      <Navbar />
      <LoginForm />
    </div>
  );
};

export default Login;
