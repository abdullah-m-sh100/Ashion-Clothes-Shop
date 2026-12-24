// Every product photo, as responsive files plus an inline blurred preview
const pictures = import.meta.glob("../assets/shop-products/*.jpg", {
  query: "?product",
  import: "default",
  eager: true,
});
const previews = import.meta.glob("../assets/shop-products/*.jpg", {
  query: "?preview",
  import: "default",
  eager: true,
});

// productImage(3) -> src/assets/shop-products/product-3.jpg
export const productImage = (number) => {
  const path = `../assets/shop-products/product-${number}.jpg`;
  return { picture: pictures[path], preview: previews[path] };
};
