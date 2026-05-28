import React from "react";
import { asserts } from "../assets/assets";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faDownload,
  faHeart,
  faPlus,
  faRightFromBracket,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const UserAccount = () => {
  const navigate = useNavigate();
  const menuItems = [
    { label: "Upload", icon: faUpload, path: "/Upload" },
    { label: "Download", icon: faDownload, path: "/Download" },
    { label: "Favorite", icon: faHeart, path: "/Favorite" },
    { label: "Logout", icon: faRightFromBracket, path: "/" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="w-full flex flex-row gap-2 sm:gap-6 p-0 items-center bg-transparent rounded-xl">
        {/* --- Profile Image Section --- */}
        <div className="relative shrink-0 group">
          {/* Image Container: responsive sizing (w-32 mobile -> w-52 desktop) */}
          <div className="w-16 h-16 sm:w-32 sm:h-32 xl:w-52 xl:h-52 rounded-full flex justify-center items-center bg-white shadow-[4px_4px_0px_0px_#000] border-2 border-black overflow-hidden">
            <img
              src={asserts.Profile}
              alt="Profile Image"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Plus Button */}
          <div className="absolute bottom-1 right-1 md:bottom-3 md:right-3">
            <button className="h-4 w-4 sm:h-8 sm:w-8 xl:h-12 xl:w-12 bg-amber-500 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer text-sm sm:text-lg md:text-2xl text-white rounded-full shadow-[2px_2px_0px_0px_#000] border-2 border-black flex items-center justify-center">
              <FontAwesomeIcon icon={faPlus} />
            </button>
          </div>
        </div>

        {/* --- Details Section --- */}
        <div className="w-full flex flex-col gap-5">
          {/* User Info */}
          <div className="flex flex-col gap-2 text-left">
            <div className="text-md sm:text-xl md:text-2xl nunito flex flex-wrap gap-2 text-gray-800">
              <i className="playwrite">Rajdeep Pal</i>
              {/* Verified Icon */}
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-2xl md:text-3xl text-blue-600 ml-1 drop-shadow-sm"
              />
            </div>

            {/* Badges Row - Flex wrap ensures they stack on small screens */}
            <div className="hidden sm:flex flex-wrap justify-start items-center gap-3 mt-1">
              {/* Student Badge */}
              <div className="px-4 py-1 bg-green-200 rounded-full border-2 border-green-600 text-green-700 font-bold story_Script text-sm md:text-lg shadow-sm">
                Student
              </div>

              {/* Followers Badge */}
              <div className="flex items-center px-4 py-1 bg-pink-200 rounded-full border-2 border-pink-600 text-pink-700 font-bold story_Script text-sm md:text-lg shadow-sm">
                Followers
                <span className="ml-2 px-2 bg-pink-600 text-pink-100 rounded-full -mr-3 text-xs md:text-sm border border-pink-800">
                  10M
                </span>
              </div>

              {/* Following Badge */}
              <div className="flex items-center px-4 py-1 bg-yellow-200 rounded-full border-2 border-yellow-600 text-yellow-700 font-bold story_Script text-sm md:text-lg shadow-sm">
                Following
                <span className="ml-2 px-2 bg-yellow-600 text-yellow-100 rounded-full -mr-3 text-xs md:text-sm border border-yellow-800">
                  100
                </span>
              </div>
            </div>
          </div>

          {/* --- Action Menu (Desktop) --- */}
          <div className="w-full hidden xl:block border-none pt-0">
            <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="whitespace-nowrap px-4 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* --- Badges (Mobile/Tablet) --- */}
      <div className="sm:hidden flex flex-wrap justify-start items-center gap-3 -mt-4">
        <div className="px-4 py-1 bg-green-200 rounded-full border-2 border-green-600 text-green-700 font-bold story_Script text-sm md:text-lg shadow-sm">
          Student
        </div>
        <div className="flex flex-col items-center px-4 py-1 bg-pink-200 rounded-full border-2 border-pink-600 text-pink-700 font-bold story_Script text-sm md:text-lg shadow-sm">
          Followers
          <span className="ml-2 px-2 bg-pink-600 text-pink-100 rounded-full -mr-3 text-xs md:text-sm border border-pink-800">
            10M
          </span>
        </div>
        <div className="flex flex-col items-center px-4 py-1 bg-yellow-200 rounded-full border-2 border-yellow-600 text-yellow-700 font-bold story_Script text-sm md:text-lg shadow-sm">
          Following
          <span className="ml-2 px-2 bg-yellow-600 text-yellow-100 rounded-full -mr-3 text-xs md:text-sm border border-yellow-800">
            100
          </span>
        </div>
      </div>

      {/* --- Action Menu (Tablet) --- */}
      <div className="w-full border-none pt-0 xl:hidden hidden sm:block">
        <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="whitespace-nowrap px-4 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* --- Action Menu (Mobile) --- */}
      <div className="w-full border-none pt-0 sm:hidden block">
        <div className="flex flex-row gap-3 h-10 pb-0 justify-start flex-wrap">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="whitespace-nowrap px-2 py-2 bg-white border-2 border-black rounded-lg shadow-[3px_3px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all active:bg-gray-100 font-bold text-sm md:text-base text-gray-800"
            >
              <FontAwesomeIcon icon={item.icon} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserAccount;
