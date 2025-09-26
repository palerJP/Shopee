import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];

  // Generate page numbers with limited range
  const maxVisiblePages = 5;
  const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(startPage + maxVisiblePages - 1, totalPages);

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center mt-8">
      <nav className="flex items-center space-x-1 text-sm">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 rounded-md border border-neutral-300 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
        >
          Prev
        </button>

        {startPage > 1 && (
          <>
            <button
              onClick={() => onPageChange(1)}
              className={`px-3 py-1.5 rounded-md border border-neutral-300 hover:bg-neutral-100 ${
                currentPage === 1 ? "bg-neutral-900 text-white" : "text-neutral-700"
              }`}
            >
              1
            </button>
            <span className="px-2 text-neutral-500">...</span>
          </>
        )}

        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`px-3 py-1.5 rounded-md border border-neutral-300 hover:bg-neutral-100 ${
              currentPage === num ? "bg-neutral-900 text-white" : "text-neutral-700"
            }`}
          >
            {num}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            <span className="px-2 text-neutral-500">...</span>
            <button
              onClick={() => onPageChange(totalPages)}
              className={`px-3 py-1.5 rounded-md border border-neutral-300 hover:bg-neutral-100 ${
                currentPage === totalPages ? "bg-neutral-900 text-white" : "text-neutral-700"
              }`}
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 rounded-md border border-neutral-300 text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
        >
          Next
        </button>
      </nav>
    </div>
  );
};

export default Pagination;
