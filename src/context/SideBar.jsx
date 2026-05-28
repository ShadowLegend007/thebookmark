import React, { useState } from "react";
import Logo from "../components/Logo";
import Menu from "./Menu";

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => {
    setIsCollapsed((prevState) => !prevState);
    console.log(
      "Sidebar toggled. Current state:",
      !isCollapsed ? "Collapsed" : "Expanded",
    );
  };

  return (
    <div
      className={`h-full py-10 px-4 lg:py-17 lg:px-8 relative ${!isCollapsed ? "w-fit" :" w-full fixed sm:w-fit bg-white"} lg:w-54`}
    >
      <Logo />
      <Menu onClick={toggleSidebar} isCollapsed={isCollapsed} />
    </div>
  );
};

export default SideBar;
