import Footer from "../../components/Footer/Footer";
import ForgotPassForm from "../../components/ForgotPassForm/ForgotPassForm";
import Navbar from "../../components/Navbar/Navbar";
import { usePageTitle } from "../../hooks/usePageTitle";

const ForgotPassword = () => {
  usePageTitle("Ashion - Forgot Password");
  return (
    <div className="ForgotPassword">
      <Navbar />
      <ForgotPassForm />
      <Footer />
    </div>
  );
};

export default ForgotPassword;
