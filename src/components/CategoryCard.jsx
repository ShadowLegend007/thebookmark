import React from "react";
import { useNavigate } from "react-router-dom";

const CategoryCard = ({ index, cate }) => {
  const navigate = useNavigate();
  return (
    <div
      key={index}
      className="group relative shrink-0 w-30 sm:w-36 h-48 sm:h-56 cursor-pointer snap-start perspective-1000"
    >
      <div
        onClick={() =>
          navigate(
            `/library?type=category&term=${encodeURIComponent(cate.name)}`,
          )
        }
        className="w-full h-full bg-white rounded-xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.1)] border border-gray-200 relative transition-all duration-300 ease-out group-hover:-translate-y-3 group-hover:rotate-1 group-hover:shadow-[0_20px_25px_-5px_rgba(255,117,86,0.25)] group-hover:border-[#FF7556] flex flex-col justify-between p-3 overflow-hidden"
      >
        {/* Card Texture (Subtle dots) */}
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#FF7556_1px,transparent_1px)] [background-size:8px_8px]" />

        {/* Top Left Corner Index */}
        <div className="flex flex-col items-center w-6 z-10">
          <span className="gluten text-xl font-bold text-gray-800 group-hover:text-[#FF7556] transition-colors">
            {cate.name.charAt(0)}
          </span>
          {/* "Suit" Diamond */}
          <div className="w-2 h-2 bg-[#FF7556] rotate-45 mt-1"></div>
        </div>

        {/* Center Art Area */}
        <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
          <div className="w-20 h-32 border border-gray-100 rounded flex flex-col justify-center items-center bg-gray-50 group-hover:bg-white group-hover:border-[#FF7556]/20 transition-all duration-300">
            {/* Placeholder for center art - using text for now */}
            <p className="gluten text-lg font-bold text-gray-800 text-center px-1 break-words rotate-45 group-hover:scale-110 transition-transform duration-300">
              {cate.name}
            </p>
          </div>
        </div>

        {/* Bottom Right Corner Index (Inverted) */}
        <div className="flex flex-col items-center w-6 self-end rotate-180 z-10">
          <span className="gluten text-xl font-bold text-gray-800 group-hover:text-[#FF7556] transition-colors">
            {cate.name.charAt(0)}
          </span>
          <div className="w-2 h-2 bg-[#FF7556] rotate-45 mt-1"></div>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
