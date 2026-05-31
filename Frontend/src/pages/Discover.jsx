import React from "react";
import SearchBar from "../components/SearchBar";
import BookRecommendation from "../context/BookRecommendation";
import NoteRecommendation from "../context/NoteRecommendation";
import Category from "../context/Category";
import RecentUploaded from "../context/RecentUploaded";
import Review from "../context/Review";
import '../css/book.css'

import { useNavigate } from "react-router-dom";

const Discover = () => {
  const navigate = useNavigate();

  const handleSearch = ({ type, term }) => {
    navigate(`/library?type=${encodeURIComponent(type)}&term=${encodeURIComponent(term)}`);
  };

  return (
    <div className="h-full w-full flex flex-col relative z-10 animate-fade-in-up">
      <div className="pt-24 sm:pt-6 pr-3 sm:pr-4 lg:pr-12 pl-3 sm:pl-5 pb-2 sm:pb-3 shrink-0 z-20 flex flex-col gap-2 sm:gap-3">
        <h2 className="text-xl sm:text-4xl cabin w-fit">Discover</h2>
        <SearchBar onSearch={handleSearch} />
      </div>
      <div className="flex-1 min-h-0 w-full overflow-y-auto scrollbar-hide">
        <div className="flex flex-col pr-3 sm:pr-4 lg:pr-12 pl-3 sm:pl-5 pt-1 pb-6 sm:pb-8 min-h-full gap-5 sm:gap-6">
          <BookRecommendation />
          <NoteRecommendation />
          <Category />
          <RecentUploaded />
          <Review />
        </div>
      </div>
    </div>
  );
};

export default Discover;
