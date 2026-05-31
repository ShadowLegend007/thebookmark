import React from "react";
import MenuTop from "../components/MenuTop";
import MenuMiddle from "../components/MenuMiddle";
import {
  faHouse,
  faBarsProgress,
  faBook,
  faHeart,
  faDownload,
  faCircleInfo,
  faCircleUser,
  faRightFromBracket,
  faCode,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import MenuBottom from "../components/MenuBottom";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const buttons = [
  { id: 1, icon: faHouse, name: "Discover", navigate: "/" },
  { id: 2, icon: faBarsProgress, name: "Category", navigate: "/category" },
  { id: 3, icon: faBook, name: "Library", navigate: "/library" },
  { id: 4, icon: faDownload, name: "Download", navigate: "/download" },
  { id: 5, icon: faHeart, name: "Favorite", navigate: "/favorite" },
  { id: 6, icon: faCircleUser, name: "Account", navigate: "/account" },
  { id: 7, icon: faCircleInfo, name: "Help", navigate: "/help" },
  { id: 8, icon: faRightFromBracket, name: "Logout", navigate: "/" },
  { id: 9, icon: faCode, name: "Developers", navigate: "/developers" },
];

const Menu = ({ onClick, isCollapsed, mobileMode = false }) => {
  // In mobileMode: only show secondary items (id > 5)
  // In desktop mode: show all items
  const visibleButtons = mobileMode
    ? buttons.filter((b) => b.id > 5)
    : buttons;

  const topButtons = mobileMode
    ? []
    : visibleButtons.filter((b) => b.id <= 5);
  const middleButtons = visibleButtons.filter((b) => b.id > 5 && b.id <= 8);
  const bottomButtons = visibleButtons.filter((b) => b.id > 8);

  const navigate = useNavigate();
  const location = useLocation();

  const activeId =
    buttons.find((b) => {
      if (b.navigate === "/") {
        return location.pathname === "/";
      }
      return (
        location.pathname === b.navigate ||
        location.pathname.startsWith(`${b.navigate}/`)
      );
    })?.id || 1;

  const handleSelect = (id, path) => {
    navigate(path);
    if (onClick) onClick();
  };

  return (
    <div
      className={`${
        mobileMode
          ? "w-full"
          : `mt-9 sm:mt-17 ${
              !isCollapsed ? "h-fit" : "h-[90%]"
            } sm:h-[90%] fixed sm:relative w-fit z-100`
      }`}
    >
      {/* Toggle button — only on desktop */}
      {!mobileMode && (
        <button
          onClick={onClick}
          className="cabin text-[12px] opacity-85 cursor-pointer hover:opacity-100 bg-white py-3 pr-3 rounded-r-full border-none w-full text-left hidden lg:flex items-center justify-start"
          aria-label="Toggle Menu"
        >
          MENU
        </button>
      )}

      <div
        className={
          mobileMode
            ? "flex flex-col w-full"
            : `overflow-auto bg-white sm:mt-2 ${
                !isCollapsed
                  ? "hidden sm:block h-0"
                  : "w-full block sm:block h-[90%]"
              } sm:h-[93%]`
        }
      >
        {topButtons.length > 0 && (
          <>
            <MenuTop
              buttons={topButtons}
              activeId={activeId}
              onSelect={handleSelect}
              isCollapsed={isCollapsed}
            />
            <hr className="opacity-45" />
          </>
        )}
        <MenuMiddle
          buttons={middleButtons}
          activeId={activeId}
          onSelect={handleSelect}
          isCollapsed={isCollapsed || mobileMode}
        />
        <hr className="opacity-45" />
        <MenuBottom
          buttons={bottomButtons}
          activeId={activeId}
          onSelect={handleSelect}
          isCollapsed={isCollapsed || mobileMode}
        />
      </div>
    </div>
  );
};

export default Menu;
