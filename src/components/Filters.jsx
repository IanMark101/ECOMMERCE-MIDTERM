import React from 'react';

const Filters = ({
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  sortOption,
  setSortOption,
  categories
}) => {
  return (
    <div className="bg-white p-6 rounded-md shadow-sm mb-8 border border-neutral-200">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex flex-col space-y-2">
          <label htmlFor="category" className="text-sm font-medium text-neutral-900">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-white text-neutral-900 border border-neutral-300 rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 transition-all duration-200"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-1 md:col-span-2 flex flex-col space-y-2">
          <label className="text-sm font-medium text-neutral-900">Price Range ($)</label>
          <div className="flex items-center space-x-4">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full bg-white text-neutral-900 border border-neutral-300 rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
            />
            <span className="text-neutral-500">-</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full bg-white text-neutral-900 border border-neutral-300 rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
            />
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          <label htmlFor="sort" className="text-sm font-medium text-neutral-900">Sort By</label>
          <select
            id="sort"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="w-full bg-white text-neutral-900 border border-neutral-300 rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
          >
            <option value="default">Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Rating</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filters;
