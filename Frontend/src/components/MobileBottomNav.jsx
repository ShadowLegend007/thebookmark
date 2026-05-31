import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faBarsProgress,
  faBook,
  faDownload,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";

const navItems = [
  { id: 2, icon: faBarsProgress, name: "Category", path: "/category" },
  { id: 3, icon: faBook, name: "Library", path: "/library" },
  { id: 1, icon: faHouse, name: "Discover", path: "/" },
  { id: 4, icon: faDownload, name: "Download", path: "/download" },
  { id: 5, icon: faHeart, name: "Favorite", path: "/favorite" },
];

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const activeId =
    navItems.find((item) => {
      if (item.path === "/") return location.pathname === "/";
      return (
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.path}/`)
      );
    })?.id || 1;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)] border-t border-gray-100 z-50 px-2 sm:px-6">
      <div className="flex justify-between items-center h-14 w-full">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-1 min-w-[50px] relative transition-transform active:scale-95"
            aria-label={item.name}
          >
            <div
              className={`flex justify-center items-center h-8 w-8 rounded-full transition-all duration-300 ${
                isActive ? "bg-[#FFF456] text-[#FF7556] shadow-sm" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="text-[1.1rem]" />
            </div>
            {isActive && (
              <span className="text-[9px] font-bold text-[#FF7556] transition-all duration-300 cabin">
                {item.name}
              </span>
            )}
          </button>
        );
      })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
