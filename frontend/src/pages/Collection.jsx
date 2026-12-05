import { useContext, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext.js";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products } = useContext(ShopContext);
  const [searchParams] = useSearchParams();
  const [showFilter, setShowFilter] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);

  const searchTerm = searchParams.get('search') ?? '';

  const categoryOptions = ["Men", "Women", "Kids"];
  const subCategoryOptions = ["Topwear", "Bottomwear", "Winterwear"];

  const toggleValue = (value, setter, list) => {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return products.filter((item) => {
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(item.category);
      const matchesSubCategory =
        selectedSubCategories.length === 0 || selectedSubCategories.includes(item.subCategory);
      const matchesSearch =
        !normalizedSearch ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch) ||
        item.subCategory.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSubCategory && matchesSearch;
    });
  }, [products, selectedCategories, selectedSubCategories, searchTerm]);

  return (
    <div className="flex flex-col gap-8 pt-10 sm:flex-row sm:gap-10">
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 flex cursor-pointer items-center gap-2 text-xl"
        >
          FILTERS
          <img
            className={`h-3 transition-transform sm:hidden ${showFilter ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt="Toggle filters"
          />
        </p>

        <div className={`mt-6 border border-gray-300 py-3 pl-5 ${showFilter ? "" : "hidden"} sm:block`}>
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {categoryOptions.map((category) => (
              <label key={category} className="flex items-center gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => toggleValue(category, setSelectedCategories, selectedCategories)}
                />
                {category}
              </label>
            ))}
          </div>
        </div>

        <div className={`mt-5 border border-gray-300 py-3 pl-5 ${showFilter ? "" : "hidden"} sm:block`}>
          <p className="mb-3 text-sm font-medium">SUB-CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            {subCategoryOptions.map((subCategory) => (
              <label key={subCategory} className="flex items-center gap-2">
                <input
                  className="w-3"
                  type="checkbox"
                  checked={selectedSubCategories.includes(subCategory)}
                  onChange={() => toggleValue(subCategory, setSelectedSubCategories, selectedSubCategories)}
                />
                {subCategory}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-2xl font-medium">
            <span className="text-gray-500">ALL</span> <span className="text-gray-700">COLLECTIONS</span>
          </div>
          {searchTerm && (
            <div className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm text-gray-600">
              Search: <span className="font-medium text-gray-800">{searchTerm}</span>
            </div>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-600">
            No products match your filters. Try another keyword or reset the filters.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 gap-y-6 sm:grid-cols-3 md:grid-cols-4">
            {filteredProducts.map((item, index) => (
              <ProductItem
                key={item?._id ?? index}
                id={item?._id}
                image={item?.image}
                name={item?.name}
                price={item?.price}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;