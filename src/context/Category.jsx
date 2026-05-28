import React, { useMemo } from "react";
import { books, notes } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import CategoryCard from "../components/CategoryCard";
import '../css/book.css'

const Category = () => {
  const navigate = useNavigate();
  const uniqueCategories = useMemo(() => {
    // 1. Combine both arrays
    const allItems = [...books, ...notes];

    // 2. Extract just the category strings
    const categoryStrings = allItems.map((item) => item.category);

    // 3. Remove duplicates using Set and convert back to array
    const uniqueList = [...new Set(categoryStrings)];

    // 4. Map to the object format your UI uses (object with a 'name' property)
    return uniqueList.map((cat) => ({ name: cat }));
  }, []);
  return (
    <div className="flex flex-col w-full">
      <div className="w-full flex justify-between items-center mb-4">
        <p className="gluten text-2xl">Category</p>
        <button
          onClick={() => navigate("/category")}
          className="nunito cursor-pointer hover:underline text-[#FF7556] font-bold"
        >
          View All
        </button>
      </div>

      <div className="flex gap-6 w-full h-75 items-center example overflow-x-auto pb-8 px-6 scrollbar-hide snap-x pt-2">
        {uniqueCategories.slice(0, 5).map((cate, index) => (
          <CategoryCard index={index} cate={cate} />
        ))}
      </div>
    </div>
  );
};

export default Category;
