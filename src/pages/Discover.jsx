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
      <div className="pt-24 pr-4 lg:pr-17 pl-5 pb-4 shrink-0 z-20 flex flex-col gap-6">
        <h2 className="text-4xl cabin w-fit">Discover</h2>
        <SearchBar onSearch={handleSearch} />
      </div>
      <div className="flex-1 w-full overflow-y-auto overflow-x-hidden scrollbar-hide">
        <div className="flex flex-col pr-4 lg:pr-17 pl-5 pt-2 pb-8 min-h-full gap-8">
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
