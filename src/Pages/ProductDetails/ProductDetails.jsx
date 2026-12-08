import Navbar from "../../components/Navbar/Navbar";
import PageTracks from "../../components/Page_Tracks/Page_Tracks";
import ProductDetailsSection from "../../components/ProductDetails_section/ProductDetails_section";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";
import Footer from "../../components/Footer/Footer";
import { Link, useParams } from "react-router-dom";
import { data } from "../../mock/data";
import { Helmet } from "react-helmet-async";

const ProductDetails = () => {
  let { id } = useParams();
  const product = data.find((item) => String(item.id) === id);

  return (
    <div className="ProductDetails">
      <Helmet>
        <title>{`Ashion - ${product ? product.title : "Product not found"}`}</title>
      </Helmet>
      <Navbar />
      {product ? (
        <>
          <PageTracks namePage={product.title} compact />
          {/* the key resets size, quantity, etc. when the product changes */}
          <ProductDetailsSection key={id} product={product} />
          <RelatedProducts key={`related-${id}`} product={product} />
        </>
      ) : (
        <div className="product-missing">
          <h1>Product not found</h1>
          <p>This product does not exist or is no longer available.</p>
          <Link className="pill-btn" to="/shop">
            Back to the shop
          </Link>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default ProductDetails;
