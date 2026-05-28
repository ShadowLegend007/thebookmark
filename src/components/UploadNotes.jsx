import { faLink, faShare, faTrash, faChartLine, faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import StatisticModal from "./StatisticModal";

const UploadNotes = ({ data }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  if (!data) return null;

  const { name, author, status, reason } = data;
  const displayName = name || data.bookName || "Unknown Note";
  const displayAuthor = author || "Unknown Author";

  let statusColor = "#5675FF"; // Grayish for Pending by default
  if (status === "Approved") statusColor = "#75FF56";
  if (status === "Rejected") statusColor = "#FF7556";

  return (
    <>
      <div 
        className="flex flex-col sm:flex-row w-full gap-3 border-2 border-dashed rounded-xl p-2 sm:p-3 mb-4 items-start sm:items-center transition-all duration-300 group" 
        style={{ 
          borderColor: statusColor, 
          backgroundColor: 'white',
          boxShadow: `4px 4px 0px 0px ${statusColor}`
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `6px 6px 0px 0px ${statusColor}`;
          e.currentTarget.style.transform = 'translate(-2px, -2px)';
          e.currentTarget.style.backgroundColor = `${statusColor}1A`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `4px 4px 0px 0px ${statusColor}`;
          e.currentTarget.style.transform = 'translate(0px, 0px)';
          e.currentTarget.style.backgroundColor = 'white';
        }}
      >
        
        {/* Icon/Cover */}
        <div 
          className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-lg flex items-center justify-center font-bold overflow-hidden transition-transform duration-300 hover:scale-105"
          style={{ backgroundColor: `${statusColor}20`, color: statusColor }}
        >
          <p className="text-xl sm:text-2xl drop-shadow-sm">📒</p>
        </div>

        {/* Details (Name + Author) */}
        <div className="flex-grow flex flex-col justify-center min-w-0 w-full sm:w-auto">
          <h2 className="text-gray-800 text-base sm:text-lg font-bold truncate tracking-tight transition-colors hover:text-gray-600 mynerve leading-tight drop-shadow-md">
            {displayName}
          </h2>
          
          {displayAuthor.toLowerCase() !== "none" && (
            <p className="text-gray-500 text-[10px] sm:text-xs flex mt-0.5 items-center gap-1 font-medium truncate">
              <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded uppercase tracking-wider">Author</span>
              {displayAuthor}
            </p>
          )}

          {/* Mobile Rejection Box */}
          {status === "Rejected" && (
            <div className="mt-1.5 sm:hidden text-[10px] text-red-600 bg-red-50 p-1.5 rounded border border-red-100 flex items-start w-full relative group/reason">
              <FontAwesomeIcon icon={faCircleInfo} className="mt-0.5 shrink-0 mr-1.5" />
              <p className="truncate">{reason || "Document did not meet guidelines"}</p>
              {/* Tooltip */}
              <div className="absolute top-full left-0 mt-1 hidden group-hover/reason:block bg-gray-800 text-white p-2 rounded z-50 shadow-lg text-xs w-max max-w-[250px] whitespace-normal">
                {reason || "Your document did not meet our quality guidelines."}
              </div>
            </div>
          )}
        </div>

        {/* Actions and Status */}
        <div className="flex flex-row items-center w-full sm:w-auto justify-between sm:justify-end gap-2 sm:gap-3 mt-1 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
          
          {/* Desktop Rejection Box */}
          {status === "Rejected" && (
            <div className="hidden sm:flex text-[10px] text-red-600 bg-red-50 p-1.5 rounded border border-red-100 items-center max-w-[150px] xl:max-w-[200px] mr-1 relative group/reason cursor-help">
              <FontAwesomeIcon icon={faCircleInfo} className="shrink-0 mr-1.5" />
              <p className="truncate font-medium">{reason || "Did not meet guidelines"}</p>
              {/* Tooltip */}
              <div className="absolute right-0 bottom-full mb-1 hidden group-hover/reason:block bg-gray-800 text-white p-2 rounded z-50 shadow-lg text-xs w-max max-w-[250px] whitespace-normal">
                {reason || "Your document did not meet our quality guidelines."}
              </div>
            </div>
          )}

          {/* Action Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {(status === "Approved" || status === "Pending") && (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="p-1 sm:p-1.5 text-gray-400 hover:text-amber-500 transition-colors duration-200 hover:scale-110 active:scale-95 cursor-pointer rounded-full" 
                title="Statistics or Details"
              >
                <FontAwesomeIcon icon={faChartLine} className="text-xs sm:text-sm" />
              </button>
            )}

            {status === "Approved" && (
              <button className="p-1 sm:p-1.5 text-gray-400 hover:text-[#75FF56] transition-colors duration-200 hover:scale-110 active:scale-95 cursor-pointer rounded-full" title="Share">
                <FontAwesomeIcon icon={faShare} className="text-xs sm:text-sm" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto sm:ml-0 shrink-0">
              {/* Status Badge */}
              <div 
              className="flex px-2 py-0.5 sm:px-3 sm:py-1 border rounded-full items-center justify-center font-bold text-[9px] sm:text-[10px] shadow-sm bg-white"
              style={{ borderColor: statusColor, color: statusColor }}
              >
              <p className="uppercase tracking-widest">{status || "Pending"}</p>
              </div>

              {/* Delete Button (Red outline with bounce) */}
              <button 
              className="p-1.5 sm:p-2 text-red-500 border border-red-200 hover:border-red-500 hover:text-white transition-all duration-300 hover:scale-110 active:scale-90 cursor-pointer rounded-full hover:bg-red-500 group/delete"
              title="Delete"
              >
              <FontAwesomeIcon icon={faTrash} className="text-xs sm:text-sm group-hover/delete:animate-bounce" />
              </button>
          </div>

        </div>
      </div>
      
      <StatisticModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        data={data} 
      />
    </>
  );
};

export default UploadNotes;
