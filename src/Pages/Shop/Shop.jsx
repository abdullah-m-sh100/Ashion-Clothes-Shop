import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import ShopSection from "../../components/Shop_section/Shop_section";
import { CATEGORIES } from "../../components/Shop_section/shopFilters";
import InstagramSection from "../../components/Instagram_section/Instagram_section";
import Footer from "../../components/Footer/Footer";
import { usePageTitle } from "../../hooks/usePageTitle";

const Shop = () => {
  usePageTitle("Ashion - Shop");
  // e.g. /shop?category=men; unknown values fall back to everything
  const [params] = useSearchParams();
  const requested = params.get("category");
  const category = CATEGORIES.some((c) => c.key === requested)
    ? requested
    : "all";

  return (
    <div className="Shop">
      <Navbar />
      <PageTracks namePage="Shop" />
      <ShopSection key={category} initialCategory={category} />
      <InstagramSection />
      <Footer />
    </div>
  );
};

export default Shop;
