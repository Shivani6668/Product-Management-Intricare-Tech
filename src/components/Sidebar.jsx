import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function Sidebar({ filters, setFilters, categories = [] }) {
  const [showPrice, setShowPrice] = useState(true);
  const [showCategory, setShowCategory] = useState(true);
  const [visibleCategories, setVisibleCategories] = useState(4);

  const handlePriceChange = (e) => {
    const value = Number(e.target.value);
    setFilters((prev) => ({ ...prev, price: value }));
  };

  const handleCategoryToggle = (category) => {
    setFilters((prev) => {
      const updated = prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories: updated };
    });
  };

  const handleReset = () => {
    setFilters({ price: 0, categories: [] });
  };

  return (
    <aside className="w-72 bg-white border-r border-gray-200 p-5 h-screen overflow-y-auto">
      <h2 className="text-2xl font-bold text-indigo-600 mb-8">Filters</h2>

      <div className="mb-6 border-b border-gray-200 pb-4">
        <div
          onClick={() => setShowPrice(!showPrice)}
          className="flex justify-between items-center cursor-pointer"
        >
          <span className="font-semibold text-gray-800">Price</span>
          {showPrice ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        {showPrice && (
          <div className="mt-4 space-y-2">
            <div className="relative w-full">
              <input
                type="range"
                min="0"
                max="1000"
                step="10"
                value={filters.price}
                onChange={handlePriceChange}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                ₹{filters.price}
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>₹0</span>
              <span>₹1000</span>
            </div>
          </div>
        )}
      </div>

      <div className="mb-6 border-b border-gray-200 pb-4">
        <div
          onClick={() => setShowCategory(!showCategory)}
          className="flex justify-between items-center cursor-pointer"
        >
          <span className="font-semibold text-gray-800">Category</span>
          {showCategory ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        {showCategory && (
          <div className="mt-4 space-y-3">
            {categories.slice(0, visibleCategories).map((category) => (
              <label
                key={category}
                className="flex items-center text-sm text-gray-700 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="mr-2 accent-indigo-600"
                />
                {category}
              </label>
            ))}

            {categories.length > visibleCategories && (
              <button
                onClick={() =>
                  setVisibleCategories(
                    visibleCategories === 4 ? categories.length : 4
                  )
                }
                className="text-indigo-600 text-sm font-medium hover:underline"
              >
                {visibleCategories === 4 ? "View More" : "View Less"}
              </button>
            )}
          </div>
        )}
      </div>

      <button
        onClick={handleReset}
        className="text-indigo-600 font-semibold text-sm hover:underline"
      >
        Reset Filters
      </button>
    </aside>
  );
}
