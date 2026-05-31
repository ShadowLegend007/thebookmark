import React, { useState } from "react";
import Logo from "../components/Logo";
import Menu from "./Menu";
import MobileBottomNav from "../components/MobileBottomNav";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBarsProgress, faX } from "@fortawesome/free-solid-svg-icons";

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const toggleSidebar = () => {
    if (isCollapsed) {
      // Start close animation
      setIsClosing(true);
      setTimeout(() => {
        setIsCollapsed(false);
        setIsClosing(false);
      }, 250);
    } else {
      setIsCollapsed(true);
    }
  };

  const closeSidebar = () => {
    if (isCollapsed) {
      setIsClosing(true);
      setTimeout(() => {
        setIsCollapsed(false);
        setIsClosing(false);
      }, 250);
    }
  };

  return (
    <>
      {/* ── Mobile / Tablet: Fixed logo + MENU button at top-left ── */}
      {/* Set to z-60 so it floats ABOVE the sliding menu (z-50) */}
      <div className="lg:hidden fixed top-2 left-0 z-60 flex flex-col drop-shadow-md gap-0.5">
        {/* Logo */}
        <div 
          className="bg-white rounded-r-full cursor-pointer py-1.5 pl-2.5 pr-6 w-fit relative z-20"
          onClick={() => (window.location.href = "/")}
        >
          <p className="playwrite text-[0.95rem] sm:text-lg text-nowrap">
            The Bookmark
          </p>
        </div>
        
        {/* MENU Button */}
        <button
          onClick={toggleSidebar}
          className="bg-white rounded-r-full cabin text-sm sm:text-base opacity-90 cursor-pointer hover:bg-gray-50 py-1.5 pl-2.5 pr-5 w-fit text-left flex items-center justify-start transition-colors relative z-10"
          aria-label="Toggle Menu"
          aria-expanded={isCollapsed}
        >
          <FontAwesomeIcon
            icon={isCollapsed ? faX : faBarsProgress}
            className="mr-1.5 text-xs"
          />
          MENU
        </button>
      </div>

      {/* ── Mobile: Backdrop overlay ── */}
      {(isCollapsed || isClosing) && (
        <button
          type="button"
          className={`lg:hidden fixed inset-0 bg-black/30 z-40 cursor-default ${
            isClosing ? "animate-fade-out" : "animate-fade-in"
          }`}
          aria-label="Close menu"
          onClick={closeSidebar}
          style={{ opacity: isClosing ? 0 : undefined }}
        />
      )}

      {/* ── Mobile: Slide-in hamburger panel (secondary items only) ── */}
      {(isCollapsed || isClosing) && (
        <div
          className={`lg:hidden fixed top-0 left-0 z-50 h-full w-fit max-w-[75vw] bg-white shadow-2xl flex flex-col pt-24 ${
            isClosing ? "animate-slide-out-left" : "animate-slide-in-left"
          }`}
        >
          {/* Panel content — starts BELOW the fixed logo/menu because of pt-24 */}
          <div className="flex-1 overflow-y-auto px-4 py-2">
            <Menu
              onClick={closeSidebar}
              isCollapsed={true}
              mobileMode={true}
            />
          </div>
        </div>
      )}

      {/* ── Mobile: Bottom quick-access nav ── */}
      <MobileBottomNav />

      {/* ── Desktop sidebar — normal flow, always visible ── */}
      <div
        className={`hidden lg:block relative lg:m-17 lg:w-54 md:h-[calc(100vh-210px)] xl:h-[calc(100vh-288px)]`}
      >
        <Logo />
        <Menu onClick={toggleSidebar} isCollapsed={true} />
      </div>
    </>
  );
};

export default SideBar;
