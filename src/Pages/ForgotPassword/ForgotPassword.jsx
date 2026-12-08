import Footer from "../../components/Footer/Footer";
import ForgotPassForm from "../../components/ForgotPassForm/ForgotPassForm";
import Navbar from "../../components/Navbar/Navbar";
import AnimatedBackground from "../../components/AnimatedBackground/AnimatedBackground";
import { Helmet } from "react-helmet-async";

const ForgotPassword = () => {
  return (
    <div className="ForgotPassword">
      <Helmet>
        <title>Ashion - Forgot Password</title>
      </Helmet>
      <AnimatedBackground />
      <Navbar />
      <ForgotPassForm />
      <Footer />
    </div>
  );
};

export default ForgotPassword;
