import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import "./style.css";

export default function ShopPagination({
  currentPage,
  setCurrentPage,
  totalPages,
}) {
  return (
    <div className="pagination-container">
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className="pagination-arrow"
        aria-label="Previous page"
      >
        <FaAngleLeft />
        <span>Previous</span>
      </button>

      <div className="pagination-numbers">
        {[...Array(totalPages)].map((_, index) => {
          const pageNum = index + 1;
          return (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              className={`page-number ${currentPage === pageNum ? "active" : ""}`}
              aria-label={`Page ${pageNum}`}
              aria-current={currentPage === pageNum ? "page" : undefined}
            >
              {pageNum}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        disabled={currentPage === totalPages}
        className="pagination-arrow"
        aria-label="Next page"
      >
        <span>Next</span>
        <FaAngleRight />
      </button>
    </div>
  );
}
