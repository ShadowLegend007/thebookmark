import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import BookLooks from "../components/BookLooks";
import ReviewSection from "../components/ReviewSection";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import '../css/book.css'

import {
  faCircleCheck,
  faDownload,
  faHeart,
  faShareNodes,
} from "@fortawesome/free-solid-svg-icons";
import { asserts } from "../assets/assets";

// 1. ActionButtons Component defined here
const ActionButtons = () => {
  const actions = [
    { icon: faShareNodes, label: "Share" },
    { icon: faDownload, label: "Download" },
    { icon: faHeart, label: "Like" },
  ];

  return (
    <div className="flex flex-col sm:flex-row justify-evenly sm:justify-start gap-4">
      {actions.map((action, index) => (
        <button
          key={index}
          className="
            h-fit
            flex justify-center items-center 
            p-2 aspect-square rounded-xl
            text-2xl text-amber-600 
            bg-amber-200 border-2 border-amber-600 
            transition-all duration-200 
            hover:bg-amber-300 hover:scale-110 hover:-rotate-3
            active:scale-90 active:rotate-0
            cursor-pointer
          "
          aria-label={action.label}
        >
          <FontAwesomeIcon icon={action.icon} />
        </button>
      ))}
    </div>
  );
};

const BookDetails = ({ title, author }) => {
  return (
    <div className="flex flex-col w-full sm:py-6 sm:gap-6">
      <p className="text-2xl sm:text-2xl text-wrap md:text-3xl lg:text-4xl xl:text-5xl playwrite">
        {title || "Book Title"}
      </p>
      <p className="sm:text-lg text-wrap md:text-xl lg:text-2xl xl:text-3xl nunito">
        {author || "Author Name"}
      </p>
    </div>
  );
};

const AccountDetails = ({ uploadedBy }) => {
  return (
    <div className="flex items-center w-full sm:pt-3 gap-3">
      {/* Profile Image with subtle hover zoom and ring */}
      <img
        src={asserts.Profile}
        alt="Profile"
        className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-md ring-2 ring-yellow-400/50 transition-transform duration-300 hover:scale-110 cursor-pointer"
      />

      {/* Text Container */}
      <div className="flex flex-col leading-tight">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
          Uploaded By
        </p>
        <div className="flex items-center gap-1">
          <p className="text-lg font-bold text-gray-800 story_Script">
            {uploadedBy || "Username"}
          </p>
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="text-blue-500 text-sm drop-shadow-sm"
          />
        </div>
      </div>

      {/* Follow Button with "Spring" Animation */}
      <button
        className="
        ml-auto sm:ml-4
        px-5 py-1.5 
        bg-yellow-100 hover:bg-yellow-300 
        text-yellow-700 font-bold 
        border-2 border-yellow-500/50 
        rounded-full 
        shadow-sm hover:shadow-md
        transform transition-all duration-200 
        active:scale-95 hover:-translate-y-0.5
        text-sm
      "
      >
        Follow
      </button>
    </div>
  );
};

const BookDescription = ({ description }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex w-full flex-col gap-2 p-1">
      <h3 className="gluten text-xl md:text-2xl text-amber-700 border-l-4 border-amber-500 pl-3">
        Descriptions
      </h3>

      <div className={`relative transition-all duration-500 ease-in-out`}>
        <p
          className={`
            text-justify mynerve text-gray-700 leading-relaxed
            ${isExpanded ? "" : "line-clamp-3 md:line-clamp-4"}
          `}
        >
          {description || "No description available."}
        </p>

        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 text-amber-600 font-bold text-sm hover:text-amber-800 flex items-center gap-1 transition-colors"
        >
          {isExpanded ? "Read Less" : "Read More"}
          <FontAwesomeIcon icon={isExpanded ? faChevronUp : faChevronDown} />
        </button>
      </div>
    </div>
  );
};

const Book = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookData = location.state?.data;

  // If no book data is passed, we could optionally redirect or show a placeholder
  const currentBook = bookData || {
    id: 1,
    bookName: "Book Title",
    author: "Author Name",
    uploadedBy: "Username",
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Architecto, dicta praesentium modi non, alias iure commodi optio corrupti nulla explicabo beatae ad saepe quod cupiditate mollitia dolores accusantium, nihil iste."
  };

  const handleRead = () => {
    navigate('/read-book', { state: { data: currentBook } });
  };

  return (
    <div className="h-full w-full overflow-y-auto overflow-x-hidden relative z-10 animate-fade-in-up scrollbar-hide">
      <div className="flex flex-col gap-8 pt-24 pr-4 lg:pr-17 pl-5 pb-8 min-h-full">
      <div className="flex w-full justify-between items-center sm:gap-4 sm:justify-start">
        <BookLooks data={currentBook} onClick={handleRead} />

        <div className="flex flex-col">
          <ActionButtons />
          <div className="hidden sm:flex">
            <BookDetails title={currentBook.bookName} author={currentBook.author} />
          </div>
          <div className="hidden sm:flex">
            <AccountDetails uploadedBy={currentBook.uploadedBy} />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:hidden">
        <BookDetails title={currentBook.bookName} author={currentBook.author} />
        <AccountDetails uploadedBy={currentBook.uploadedBy} />
      </div>
      <BookDescription description={currentBook.description} />
      <ReviewSection uploader={currentBook.uploadedBy} />
      </div>
    </div>
  );
};

export default Book;
