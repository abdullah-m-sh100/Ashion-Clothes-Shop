import "./ProductImage.css";
import Picture from "../Picture/Picture";
import { data } from "../../mock/data";

// A few catalog photos are only 90px wide; enlarging them to fill a card
// makes them blurry, so `is-small` shows them smaller
const SMALL_PHOTO = 200;

// The photo comes from the catalog, not from `product`: items saved in the
// cart or wishlist keep the file addresses of the day they were added, and
// those stop working after the next deploy.
const ProductImage = ({ product, sizes, alt = "", ...rest }) => {
  const item = data.find(({ id }) => id === product.id);
  if (!item) return <span className="ProductImage" />;

  const { picture, preview } = item.image;
  return (
    <span
      className={`ProductImage ${picture.img.w < SMALL_PHOTO ? "is-small" : ""}`}
    >
      <Picture
        image={picture}
        sizes={sizes}
        alt={alt}
        style={{ backgroundImage: `url(${preview})` }}
        {...rest}
      />
    </span>
  );
};

export default ProductImage;
