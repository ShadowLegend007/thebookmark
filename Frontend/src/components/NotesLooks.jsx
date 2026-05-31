import React from "react";
import "../css/book.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileArrowUp } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const NoteCoverColor = [
  "#ef8354", "#d81159", "#0c0f0a", "#55828b", "#004e98", "#ff4800"
];

const sizeClasses = {
  sm: "book-card book-card--sm",
  md: "book-card book-card--md",
  lg: "book-card book-card--lg",
};

const NotesLooks = ({ data, size = "md" }) => {
  const navigate = useNavigate();
  const bgColor = data?.id
    ? NoteCoverColor[data.id % NoteCoverColor.length]
    : NoteCoverColor[0];

  const handleClick = () => {
    navigate('/note', { state: { data } });
  };

  return (
    <div className={`book-card cursor-pointer ${sizeClasses[size] || sizeClasses.md}`} onClick={handleClick}>
      <div className="book-container">
        <div className="book-page last-page" style={{ backgroundColor: bgColor }} />
        <div className="book-page middle-page" />
        <div
          className="book-page cover-page p-2 sm:p-3 flex flex-col relative"
          style={{ backgroundColor: bgColor }}
        >
          <div className="w-full flex justify-end shrink-0">
            <p className="bg-[#38b000] px-2 py-0.5 rounded-2xl w-fit text-[9px] sm:text-[10px] font-bold text-black shadow-sm">
              Note
            </p>
          </div>
          <div className="flex-1 min-h-0 flex flex-col justify-center overflow-hidden py-1">
            <h2 className="text-white text-xs sm:text-sm md:text-base w-full mynerve leading-tight drop-shadow-md line-clamp-4">
              {data?.bookName || "Unknown Title"}
            </h2>
          </div>
          <div className="flex justify-start items-center shrink-0 w-full pt-1 text-[#fff3b0] gap-1 border-t border-white/20">
            <FontAwesomeIcon icon={faFileArrowUp} className="text-[9px] sm:text-xs shrink-0" />
            <p className="text-[9px] sm:text-[10px] font-medium truncate">
              {data?.uploadedBy || "Unknown"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesLooks;
