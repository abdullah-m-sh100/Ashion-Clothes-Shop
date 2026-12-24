import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import ProductDetailsSection from "../../components/ProductDetails_section/ProductDetails_section";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";
import Footer from "../../components/Footer/Footer";
import EmptyText from "../../components/EmptyText";
import { useParams } from "react-router-dom";
import { data } from "../../mock/data";
import { usePageTitle } from "../../hooks/usePageTitle";

const ProductDetails = () => {
  let { id } = useParams();
  const product = data.find((item) => String(item.id) === id);
  usePageTitle(`Ashion - ${product ? product.title : "Product not found"}`);

  return (
    <div className="ProductDetails">
      <Navbar />
      {product ? (
        <>
          <PageTracks namePage={product.title} compact />
          {/* the key resets size, quantity, etc. when the product changes */}
          <ProductDetailsSection key={id} product={product} />
          <RelatedProducts key={`related-${id}`} product={product} />
        </>
      ) : (
        <EmptyText
          as="h1"
          title="Product not found"
          text="This product does not exist or is no longer available."
          linkLabel="Back to the shop"
        />
      )}
      <Footer />
    </div>
  );
};

export default ProductDetails;
