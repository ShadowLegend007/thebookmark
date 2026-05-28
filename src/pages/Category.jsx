import React, { useMemo } from "react";
import { books, notes } from "../assets/assets";
import CategoryCard from "../components/CategoryCard";
import '../css/book.css'

const Category = () => {
  const [selectedLetter, setSelectedLetter] = React.useState(null);

  const uniqueCategories = useMemo(() => {
    const allItems = [...books, ...notes];

    const categoryStrings = allItems.map((item) => item.category);

    const uniqueList = [...new Set(categoryStrings)];

    let categories = uniqueList.filter(Boolean).map((cat) => ({ name: cat }));

    if (selectedLetter) {
      categories = categories.filter(
        (cat) => cat.name && cat.name.toUpperCase().startsWith(selectedLetter),
      );
    }

    return categories.sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedLetter]);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const handleLetterClick = (letter) => {
    if (selectedLetter === letter) {
      setSelectedLetter(null);
    } else {
      setSelectedLetter(letter);
    }
  };

  return (
    <div className="h-full w-full flex flex-col relative z-10 animate-fade-in-up">
      <div className="pt-24 pr-4 lg:pr-17 pl-5 pb-2 shrink-0 z-20 flex flex-col gap-6">
        <h2 className="text-4xl cabin w-fit">Category</h2>
        <div className="flex gap-2 w-full pb-2 flex-wrap border-b border-gray-300">
          {alphabet.map((letter) => (
            <div
              key={letter}
              onClick={() => handleLetterClick(letter)}
              className={`relative shrink-0 h-6 w-6 aspect-square flex justify-center items-center cursor-pointer z-10 bg-white/80 backdrop-blur-sm border-2 border-dashed ${selectedLetter === letter ? "border-[#FF7556] text-[#FF7556]" : "border-gray-300 text-gray-400"} gluten text-xl rounded-full hover:rotate-0 transition-transform duration-300 shadow-sm hover:shadow-md snap-start`}
            >
              {selectedLetter === letter ? letter.toLowerCase() : letter}
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 w-full overflow-y-auto overflow-x-hidden scrollbar-hide">
        <div className="flex flex-col pr-4 lg:pr-17 pl-5 pt-4 pb-8 min-h-full">
      <div className="flex gap-6 flex-wrap justify-start items-start w-full pb-8 pt-2">
        {uniqueCategories.map((cate, index) => (
          <CategoryCard key={cate.name || index} index={index} cate={cate} />
        ))}
      </div>
      </div>
      </div>
    </div>
  );
};

export default Category;
