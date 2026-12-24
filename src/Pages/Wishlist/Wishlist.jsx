import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import Navbar from "../../components/Navbar/Navbar";
import { usePageTitle } from "../../hooks/usePageTitle";
import WishlistSection from "../../components/Wishlist-section/Wishlist-section";
import Footer from "../../components/Footer/Footer";

const Wishlist = () => {
  usePageTitle("Ashion - Wishlist");
  return (
    <div>
      <Navbar />
      <PageTracks namePage="Wishlist" />
      <WishlistSection />
      <Footer />
    </div>
  );
};

export default Wishlist;
