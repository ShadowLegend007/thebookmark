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
    <div className="bg-[#EAE6D7] absolute top-0 left-0 w-full h-[40%] rounded-tr-4xl rounded-bl-4xl z-0">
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
      <div className="w-full flex justify-end pt-17 p-4 lg:pt-17 lg:pr-17 absolute z-90 gap-4">
        <>
          <p className="cursor-pointer nunito text-xl">
            Hi{" "}
            <b className="text-2xl" onClick={() => navigate("/account")}>
              Rajdeep
            </b>
          </p>
          <div ref={notificationRef} className="relative z-50">
            <div
              onClick={() => setShowNotifications(!showNotifications)}
              className="h-8 w-8 flex justify-center items-center rounded-2xl cursor-pointer hover-left-right bg-[#fff456] text-[#FF7556]"
            >
              <FontAwesomeIcon icon={faBell} />
            </div>
            <div
              className={`absolute right-0 top-12 transition-all duration-300 origin-top-right transform ${showNotifications ? "scale-100 opacity-100 visible" : "scale-95 opacity-0 invisible pointer-events-none"}`}
            >
              <Notification />
            </div>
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
