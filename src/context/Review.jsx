import React from "react";
import { review } from "../assets/assets";
import ReviewBox from "../components/ReviewBox";

const Review = () => {
  return (
    <div className="flex flex-col w-full">
      <div className="w-full flex justify-between items-center mb-4">
        <p className="gluten text-2xl">Review</p>
      </div>

      <div className="flex overflow-hidden w-full mask-image-linear-gradient [--marquee-state:running] has-[.review-card:hover]:[--marquee-state:paused]">
        <div
          className="flex shrink-0 gap-6 animate-marquee [animation-play-state:var(--marquee-state)] pr-6 min-w-full"
          aria-hidden="true"
        >
          {review.map((item, index) => (
            <ReviewBox key={`original-${item.id}`} data={item} index={index} />
          ))}
        </div>
        <div
          className="flex shrink-0 gap-6 animate-marquee [animation-play-state:var(--marquee-state)] pr-6 min-w-full"
          aria-hidden="true"
        >
          {review.map((item, index) => (
            <ReviewBox key={`dup-${item.id}`} data={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Review;
