export const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "women", label: "Women" },
  { key: "men", label: "Men" },
  { key: "kids", label: "Kids" },
  { key: "accessories", label: "Accessories" },
  { key: "cosmetic", label: "Cosmetic" },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

// A product colour such as "Light Blue" belongs to a family by keyword
export const COLORS = [
  { key: "Black", swatch: "#161616", words: ["black"] },
  { key: "White", swatch: "#ffffff", words: ["white", "cream"] },
  { key: "Grey", swatch: "#9a9a9a", words: ["grey", "silver"] },
  { key: "Red", swatch: "#c62828", words: ["red", "burgundy"] },
  { key: "Pink", swatch: "#f2a7bd", words: ["pink", "rose"] },
  { key: "Blue", swatch: "#2f5fb3", words: ["blue", "navy"] },
  { key: "Green", swatch: "#5d7f45", words: ["green", "olive", "khaki"] },
  { key: "Yellow", swatch: "#e8c22e", words: ["yellow", "gold"] },
  { key: "Brown", swatch: "#8a5a36", words: ["brown", "tan", "camel"] },
  { key: "Beige", swatch: "#d9c7a7", words: ["beige", "natural"] },
];

export const NO_FILTERS = { category: "all", sizes: [], colors: [] };

export const filterProducts = (products, { category, sizes, colors }) => {
  const words = COLORS.filter((c) => colors.includes(c.key)).flatMap(
    (c) => c.words,
  );

  return products.filter(
    (item) =>
      (category === "all" || item.categories === category) &&
      (sizes.length === 0 ||
        item.details.sizes.some((size) => sizes.includes(size))) &&
      (words.length === 0 ||
        item.details.colors.some((color) =>
          words.some((word) => color.toLowerCase().includes(word)),
        )),
  );
};
