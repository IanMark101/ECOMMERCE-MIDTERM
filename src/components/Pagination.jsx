import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  const maxPageLinks = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxPageLinks / 2));
  let endPage = Math.min(totalPages, startPage + maxPageLinks - 1);

  if (endPage - startPage + 1 < maxPageLinks) {
    startPage = Math.max(1, endPage - maxPageLinks + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex justify-center items-center mt-12 space-x-2">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className={`py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300 border border-neutral-200 ${
          currentPage === 1
            ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-900 hover:bg-neutral-100'
        }`}
      >
        First
      </button>

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300 border border-neutral-200 ${
          currentPage === 1
            ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-900 hover:bg-neutral-100'
        }`}
      >
        Previous
      </button>

      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300 border border-neutral-200 ${
            number === currentPage
              ? 'bg-neutral-900 text-white hover:bg-neutral-800'
              : 'bg-white text-neutral-900 hover:bg-neutral-100'
          }`}
        >
          {number}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300 border border-neutral-200 ${
          currentPage === totalPages
            ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-900 hover:bg-neutral-100'
        }`}
      >
        Next
      </button>

      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className={`py-2 px-4 rounded-md text-sm font-medium transition-colors duration-300 border border-neutral-200 ${
          currentPage === totalPages
            ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            : 'bg-white text-neutral-900 hover:bg-neutral-100'
        }`}
      >
        Last
      </button>
    </div>
  );
};

export default Pagination;
