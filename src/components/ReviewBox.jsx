import {
  faQuoteLeft,
  faQuoteRight,
  faStar,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const ReviewBox = ({ data, index }) => {
  const themes = [
    {
      id: 1,
      back: "#B85F8D",
      front: "#DEAEC4",
    },
    {
      id: 2,
      back: "#3AB54A",
      front: "#9CD79C",
    },
    {
      id: 3,
      back: "#F7941F",
      front: "#FEC989",
    },
  ];

  const currentTheme = themes[index % themes.length];

  return (
    <div className="review-card min-h-80 min-w-100 relative mt-6 ml-4 transition-transform duration-300 hover:scale-105">
      <div
        className="h-fit w-75 z-10 bg-amber-50 rounded-l-4xl rounded-tr-4xl absolute top-0 right-0 flex flex-col p-3 shadow-[0px_0px_16px_0px_#0005]"
      >
        {/* star */}
        <div
          className="flex absolute right-0 top-0 px-4 py-2 bg-white border-b-2 border-l-2 border-r-2 gap-2 text-lg text-[#F7941F] rounded-l-[100%] rounded-r-[100%] "
          style={{
            borderColor: currentTheme.back,
          }}
        >
          {[...Array(5)].map((_, i) => (
            <FontAwesomeIcon
              key={i}
              icon={faStar}
              className={i < data.star ? "opacity-100" : "opacity-30"}
            />
          ))}
        </div>
        <div className="w-full flex justify-start">
          <FontAwesomeIcon
            icon={faQuoteLeft}
            className="text-4xl"
            style={{ color: currentTheme.front }}
          />
        </div>
        <p className="text-md mynerve text-center line-clamp-4">
          {data.text}
        </p>
        <div className="w-full flex justify-end">
          <FontAwesomeIcon
            icon={faQuoteRight}
            className="text-4xl"
            style={{ color: currentTheme.front }}
          />
        </div>
      </div>
      <div className="w-fit pr-6 h-40 flex items-end -skew-x-20 bg-[#555] rounded-[50px] absolute left-5 top-25 shadow-[0px_0px_16px_0px_#0005]" style={{ backgroundColor: currentTheme.back }}>
        <div className="w-full flex p-2 skew-x-20 gap-4 items-end">
          <div className="h-12 aspect-square flex justify-center text-2xl items-center rounded-full bg-white" style={{ color: currentTheme.back }}>
            <FontAwesomeIcon icon={faUser} />
          </div>
          <div className="flex flex-col text-white">
            <b className="gluten text-2xl -mb-2">{data.name}</b>
            <p className="nunito">{data.designation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewBox;
