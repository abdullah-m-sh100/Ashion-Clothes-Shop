import Navbar from "../../components/Navbar/Navbar";
import EmptyText from "../../components/EmptyText";
import Footer from "../../components/Footer/Footer";
import { usePageTitle } from "../../hooks/usePageTitle";
import "./errorPage.css";

const ErrorPage = () => {
  usePageTitle("Ashion - Page not found");
  return (
    <div className="ErrorPage">
      <Navbar />
      <EmptyText
        as="h1"
        icon="404"
        title="This page doesn’t exist"
        text="The link may be old or mistyped. The collection is still here."
      />
      <Footer />
    </div>
  );
};

export default ErrorPage;
