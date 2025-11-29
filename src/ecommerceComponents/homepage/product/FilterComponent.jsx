

import { useState, useEffect } from "react";
import { useCategory } from "../../../context/CategoryContext";
import { GoPlus } from "react-icons/go";
import { FiMinus } from "react-icons/fi";
import { Range } from "react-range";
import { useProductContext } from "../../../context/ProductContext";

const DEBOUNCE_MS = 3000;
import axios from "../../../utils/axiosConfig.js";

export default function FilterComponent({ onChange, setLoading, setProducts }) {
  const { categories } = useCategory();
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [filters, setFilters] = useState({
    category: [], // For multi-select
    priceRange: [0, 10000], // New slider state with min and max
    isFeatured: false,
    stock: "",
    search: "",
  });
  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        let response;

        // If search is empty, fetch all products (or fetch with no filter)
        if (!filters.search) {
          response = await axios.post(`/product/search-products`, {
            searchString: "",
          }); // or your endpoint for all products
        } else {
          // else search by string
          response = await axios.post("/product/search-products", {
            searchString: filters.search,
          });
        }

        setSearchResults(response?.data?.data || []);
        setProducts(response?.data?.data || []);
      } catch (error) {
        setSearchResults([]);
      }
      setLoading(false);
    }, DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [filters.search]);

  const [openSections, setOpenSections] = useState({
    category: true,
    price: false,
    featured: false,
    stock: false,
    brand: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);
    if (onChange) onChange(updated);
  };

  const toggleCategory = (catId) => {
    let updatedCategories = [];
    if (filters.category.includes(catId)) {
      updatedCategories = filters.category.filter((id) => id !== catId);
    } else {
      updatedCategories = [...filters.category, catId];
    }
    handleChange("category", updatedCategories);
  };

  // Price slider range config
  const PRICE_MIN = 0;
  const PRICE_MAX = 10000;
  const STEP = 50;

  return (
    <div className="bg-white p-5 sticky rounded-lg shadow-lg space-y-6 max-w-md mx-auto">
      {/* Search Bar */}
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
          className="w-full rounded-md border border-gray-300 shadow-sm focus:border-[#c52a3d] focus:ring-1 focus:ring-[#c52a3d] text-sm px-4 py-2 placeholder-gray-400 transition"
        />
      </div>

      {/* Category */}
      <div>
        <SectionHeader
          title="Category"
          sectionKey="category"
          toggleSection={toggleSection}
          open={openSections.category}
        />
        {openSections.category && (
          <div className="flex flex-wrap gap-3 pt-2 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {categories?.data?.map((cat) => {
              const isSelected = filters.category.includes(cat._id);
              return (
                <button
                  key={cat._id}
                  onClick={() => toggleCategory(cat._id)}
                  type="button"
                  className={`px-4 py-1.5 text-xs rounded-full border transition-all duration-200 select-none active:scale-[0.97] ${
                    isSelected
                      ? "bg-[#c52a3d] text-white border-[#c52a3d] shadow-md"
                      : "bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-300"
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div>
        <SectionHeader
          title="Price Range"
          sectionKey="price"
          toggleSection={toggleSection}
          open={openSections.price}
        />
        {openSections.price && (
          <div className="pt-3">
            <Range
              values={filters.priceRange}
              step={STEP}
              min={PRICE_MIN}
              max={PRICE_MAX}
              onChange={(values) => handleChange("priceRange", values)}
              renderTrack={({ props, children }) => (
                <div
                  {...props}
                  className="h-1 w-full rounded-full bg-gradient-to-r from-[#c52a3d] via-pink-500 to-[#6b2a3a]"
                >
                  {children}
                </div>
              )}
              renderThumb={({ props, index }) => (
                <div
                  {...props}
                  className="h-5 w-5 rounded-full bg-white border-2 border-[#c52a3d] shadow-md cursor-pointer"
                >
                  <div className="absolute top-6 w-12 text-center text-xs font-semibold text-[#c52a3d] select-none">
                    ₹{filters.priceRange[index]}
                  </div>
                </div>
              )}
            />
            <div className="flex justify-between mt-3 text-xs font-semibold text-gray-600 select-none">
              <span>₹{PRICE_MIN}</span>
              <span>₹{PRICE_MAX}</span>
            </div>
          </div>
        )}
      </div>

      {/* Stock Status */}
      <div>
        <SectionHeader
          title="Stock Status"
          sectionKey="stock"
          toggleSection={toggleSection}
          open={openSections.stock}
        />
        {openSections.stock && (
          <div className="space-y-2 pt-2">
            {["in", "out"].map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 text-sm text-gray-700 select-none cursor-pointer"
              >
                <input
                  type="radio"
                  name="stock"
                  value={status}
                  checked={filters.stock === status}
                  onChange={() => handleChange("stock", status)}
                  className="h-4 w-4 text-[#c52a3d] focus:ring-[#c52a3d]"
                />
                {status === "in" ? "In Stock" : "Out of Stock"}
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function SectionHeader({ title, sectionKey, toggleSection, open }) {
  return (
    <button
      type="button"
      onClick={() => toggleSection(sectionKey)}
      className="flex w-full items-center justify-between py-3 text-sm font-medium text-gray-900 hover:text-[#c52a3d] transition"
      aria-expanded={open}
      aria-controls={`${sectionKey}-section`}
    >
      {title}
      {open ? (
        <FiMinus className="h-5 w-5 text-[#c52a3d]" aria-hidden="true" />
      ) : (
        <GoPlus className="h-5 w-5 text-[#c52a3d]" aria-hidden="true" />
      )}
    </button>
  );
}
