import React from "react";

const Header = ({
  searchTerm,
  handleSearchChange,
  handleSearchSubmit,
  suggestions,
  handleSuggestionClick,
  cartCount,
  handleViewCart,
  handleBackToProducts,
  handleGoHomeAndReset,
  view,
  searchInputRef,
  handleSearchFocus,
  setSuggestions
}) => {
  return (
    <header className="bg-white sticky top-0 z-50 border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Logo + Back Button */}
        <div className="flex items-center gap-3">
          {(view === 'product-detail' || view === 'cart-page') && (
            <button
              onClick={handleBackToProducts}
              className="text-neutral-600 hover:text-neutral-900 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 19-7-7 7-7"/>
                <path d="M19 12H5"/>
              </svg>
            </button>
          )}
          <h1
            onClick={handleGoHomeAndReset}
            className="text-xl sm:text-2xl font-bold text-orange-500 cursor-pointer hover:text-orange-600 transition"
          >
            Shopeasy
          </h1>
        </div>

        {/* Search bar */}
        <div className="relative flex-1 min-w-[200px] max-w-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={handleSearchFocus}
              onBlur={() => setTimeout(() => setSuggestions([]), 200)}
              className="w-full px-4 py-2 pr-10 border border-neutral-300 rounded-md text-sm focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-orange-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.3-4.3"/>
              </svg>
            </button>
          </form>

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <ul className="absolute top-full left-0 w-full bg-white border border-neutral-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto mt-1 text-sm">
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  onMouseDown={() => handleSuggestionClick(s)}
                  className="px-4 py-2 cursor-pointer hover:bg-neutral-100 transition"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Cart icon */}
        <button
          onClick={handleViewCart}
          className="relative text-neutral-700 hover:text-orange-500 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="21" r="1"/>
            <circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 text-[10px] w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
