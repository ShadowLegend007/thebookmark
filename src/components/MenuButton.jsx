import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const MenuButton = ({ icon, name, active, onClick, isCollapsed }) => {
  return (
    <div 
      onClick={onClick} 
      className="flex gap-2 text-md items-center hover:bg-[#f0f0f0] cursor-pointer p-1 rounded-2xl"
    >
      <div 
        className={`h-8 w-8 flex justify-center items-center rounded-2xl ${
            active 
            ? "bg-[#FF7556] text-[#ffffff]" 
            : "bg-[#f0f0f0] text-[#000000]/70" 
        }`}
      >
        <FontAwesomeIcon icon={icon} />
      </div>
      <p className={`nunito ${!isCollapsed ? 'hidden' : 'block'} lg:flex text-lg ${active ? "font-bold opacity-90" : "font-medium opacity-70"}`}>
        {name}
      </p>
    </div>
  );
};

export default MenuButton;