import React from 'react';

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
        <header className="bg-blue-600 shadow-md sticky top-0 z-40 border-b border-blue-700">
            <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center py-4 px-4 max-w-7xl">
                <div className="flex items-center space-x-4">
                    {(view === 'product-detail' || view === 'cart-page') && (
                        <button
                            onClick={handleBackToProducts}
                            className="text-white hover:text-gray-200 transition-colors duration-200"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                className="lucide lucide-arrow-left">
                                <path d="m12 19-7-7 7-7" />
                                <path d="M19 12H5" />
                            </svg>
                        </button>
                    )}
                    <h1 onClick={handleGoHomeAndReset} className="text-2xl font-bold text-white cursor-pointer hover:text-gray-200 transition-colors duration-200">
                        Ecommerce
                    </h1>
                </div>

                <div className="relative w-full sm:w-1/2 my-4 sm:my-0">
                    <form onSubmit={handleSearchSubmit} className="relative">
                        {/* Clickable Search Icon */}
                        <button
                            type="submit"
                            className="absolute inset-y-0 left-3 flex items-center text-white hover:text-gray-200"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <path d="m21 21-4.3-4.3" />
                            </svg>
                        </button>

                        {/* Search Input */}
                        <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={handleSearchFocus}
                            onBlur={() => setTimeout(() => setSuggestions([]), 200)}
                            className="w-full pl-10 pr-4 py-2 bg-white text-blue-900 border border-blue-300 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 transition-all duration-200"
                        />
                    </form>

                    {/* Suggestions Dropdown */}
                    {suggestions.length > 0 && (
                        <ul className="absolute top-[calc(100%+0.5rem)] w-full bg-white border border-blue-300 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                            {suggestions.map((s, index) => (
                                <li
                                    key={index}
                                    onMouseDown={() => handleSuggestionClick(s)}
                                    className="p-3 text-blue-900 hover:bg-blue-100 cursor-pointer transition-colors duration-150"
                                >
                                    {s}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Cart Button */}
                <button
                    onClick={handleViewCart}
                    className="relative text-white hover:text-gray-200 transition-colors duration-200"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="lucide lucide-shopping-cart">
                        <circle cx="8" cy="21" r="1" />
                        <circle cx="19" cy="21" r="1" />
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                    </svg>
                    {cartCount > 0 && (
                        <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-5 h-5 flex items-center justify-center bg-red-600 text-white rounded-full text-xs font-semibold">{cartCount}</span>
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
