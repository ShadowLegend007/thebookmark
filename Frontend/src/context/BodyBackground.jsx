import { faBell, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Notification from "../components/Notification";

const BodyBackground = () => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-[#EAE6D7] absolute top-0 left-0 w-full h-[16%] sm:h-[22%] md:h-[26%] lg:h-[30%] rounded-tr-4xl rounded-bl-4xl z-0">
      <style>
        {`
            @keyframes leftRight {
              0%, 100% { transform: translateX(0) rotate(0deg); }
              25% { transform: translateX(-3px) rotate(-10deg); }
              75% { transform: translateX(3px) rotate(10deg); }
            }
            .hover-left-right:hover svg {
              animation: leftRight 0.4s ease-in-out infinite;
            }
          `}
      </style>
      <div className="w-full flex justify-end pt-3 sm:pt-4 p-3 sm:p-4 lg:pr-12 absolute z-90 gap-3 sm:gap-4">
        <>
          <div
            onClick={() => navigate("/account")}
            className="h-9 w-9 sm:h-10 sm:w-10 flex justify-center items-center rounded-full cursor-pointer bg-white text-gray-700 shadow-[2px_2px_10px_rgba(0,0,0,0.05)] border border-gray-100 hover:bg-gray-50 transition-colors z-50 mr-1"
            aria-label="User Account"
          >
            <FontAwesomeIcon icon={faUser} className="text-lg" />
          </div>
        </>
        <div className="hidden">
          {/* --- Action Menu (Desktop) --- */}
          <div className="w-full hidden xl:block border-none pt-0">
            <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
              
                <button
                  onClick={() => navigate("/login")}
                  className="whitespace-nowrap px-4 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
                >
                  Login
                </button>
            </div>
          </div>
          {/* --- Action Menu (Tablet) --- */}
          <div className="w-full border-none pt-0 xl:hidden hidden sm:block">
            <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
             
                <button
                  onClick={() => navigate("/login")}
                  className="whitespace-nowrap px-4 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
                >
                  Login
                </button>
            </div>
          </div>

          {/* --- Action Menu (Mobile) --- */}
          <div className="w-full border-none pt-0 sm:hidden block">
            <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
              
                <button
                  onClick={() => navigate("/login")}
                  className="whitespace-nowrap px-2 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
                >
                  <FontAwesomeIcon icon={faUser} />
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyBackground;
