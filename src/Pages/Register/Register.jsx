import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import AnimatedBackground from "../../components/AnimatedBackground/AnimatedBackground";
import RegisterForm from "../../components/Register-form/Register-form";

import { Helmet } from "react-helmet-async";

const Register = () => {
  return (
    <div className="Register">
      <Helmet>
        <title>Ashion - Register</title>
      </Helmet>
      <AnimatedBackground />
      <Navbar />
      <RegisterForm />
    </div>
  );
};

export default Register;
