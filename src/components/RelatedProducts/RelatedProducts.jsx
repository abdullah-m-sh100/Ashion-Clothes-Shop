import "./RelatedProducts.css";
import ProductCard from "../product_card/product_card";
import Reveal from "../Reveal/Reveal";
import SectionHead from "../SectionHead/SectionHead";
import { data } from "../../mock/data";

// Up to four other products from the same category
const RelatedProducts = ({ product }) => {
  const related = data
    .filter(
      (item) => item.categories === product.categories && item.id !== product.id,
    )
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="RelatedProducts">
      <SectionHead eyebrow="You may also like" title="Related products" />
      <div className="cards">
        {related.map((item, i) => (
          <Reveal key={item.id} delay={i * 100}>
            <ProductCard product={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
