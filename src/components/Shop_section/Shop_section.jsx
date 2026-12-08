import "./Shop_section.css";
import ShopProducts from "../Shop_products/Shop_products";
import OptionShopPage from "../Option-Shop-page/Option-Shop-page";
import { useRef, useState } from "react";
import { data } from "../../mock/data";
import ShopPagination from "../ShopPagination";
import { filterProducts, NO_FILTERS } from "./shopFilters";

const PER_PAGE = 9;

const ShopSection = ({ initialCategory = "all" }) => {
  const [filters, setFilters] = useState({
    ...NO_FILTERS,
    category: initialCategory,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const topRef = useRef(null);

  const filtered = filterProducts(data, filters);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const first = (currentPage - 1) * PER_PAGE;
  const currentProducts = filtered.slice(first, first + PER_PAGE);

  const changeFilters = (next) => {
    setFilters(next);
    setCurrentPage(1);
  };

  const changePage = (page) => {
    setCurrentPage(page);
    topRef.current.scrollIntoView();
  };

  return (
    <div className="ShopSection" ref={topRef}>
      <OptionShopPage filters={filters} onChange={changeFilters} />

      <div className="column">
        <p className="result-count" aria-live="polite">
          {filtered.length === 0
            ? "No products"
            : `Showing ${first + 1}–${first + currentProducts.length} of ${filtered.length} products`}
        </p>

        <ShopProducts
          currentProducts={currentProducts}
          onReset={() => changeFilters(NO_FILTERS)}
        />

        {totalPages > 1 && (
          <ShopPagination
            setCurrentPage={changePage}
            currentPage={currentPage}
            totalPages={totalPages}
          />
        )}
      </div>
    </div>
  );
};

export default ShopSection;
