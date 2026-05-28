import React from "react";
import "../css/book.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileArrowUp } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const NotesLooks = ({ data }) => {
  const navigate = useNavigate();
  const BookCoverColor = [
    "#ef8354", "#d81159", "#0c0f0a", "#55828b", "#004e98", "#ff4800"
  ];

  // Deterministic color based on ID or random if no ID
  const bgColor = data?.id
    ? BookCoverColor[data.id % BookCoverColor.length]
    : BookCoverColor[0];

  const handleClick = () => {
    navigate('/note', { state: { data } });
  };

  return (
    <div className="flex justify-center items-center shrink-0 w-34 h-48 sm:w-44 sm:h-60 md:w-[200px] md:h-[267px] mt-3 mr-2 cursor-pointer" onClick={handleClick}>
      <div className="book-container">
        <div
          className="book-page last-page"
          style={{ backgroundColor: bgColor }}
        ></div>

        <div className="book-page middle-page"></div>

        <div
          className="book-page cover-page p-2 md:p-3 flex flex-col relative"
          style={{ backgroundColor: bgColor }}
        >
          <div className="w-full flex justify-end mt-2 md:mt-3 pr-1">
            <p className="bg-[#38b000] px-2 py-0.5 md:px-3 rounded-2xl w-fit text-[10px] md:text-xs font-bold text-black shadow-sm">
              Note
            </p>
          </div>
          <h2 className="text-white text-sm sm:text-base md:text-[20px] pt-2 md:pt-4 w-full mynerve leading-tight drop-shadow-md">
            {data?.bookName || "Unknown Title"}
          </h2>
          <div className="absolute flex justify-start items-center bottom-0 left-0 w-full p-2 md:p-3 text-[#fff3b0] gap-1 md:gap-2">
            <FontAwesomeIcon icon={faFileArrowUp} className="text-xs md:text-sm" />
            <p className="text-[10px] md:text-xs font-medium truncate">
              {data?.uploadedBy || "Unknown"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesLooks;
