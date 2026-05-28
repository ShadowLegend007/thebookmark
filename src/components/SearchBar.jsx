import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faChevronDown,
  faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import { books, notes } from "../assets/assets";

export const Suggestion = ({ data, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex gap-4 items-center px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
    >
      <FontAwesomeIcon
        icon={faMagnifyingGlass}
        className="text-gray-400 text-sm"
      />
      <p className="text-gray-700 font-medium line-clamp-1">{data}</p>
    </div>
  );
};

const SearchBar = ({ onSearch }) => {
  const [searchType, setSearchType] = useState("Name");
  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef(null);

  const placeholderValue = {
    Name: "Search by Book or Notes Name",
    Author: "Search by Author Name",
    category: "Search by Category",
    uploadedBy: "Search by Uploader",
    Subject: "Search by Subject",
  };

  const options = [
    { value: "Name", label: "Name" },
    { value: "Author", label: "Author" },
    { value: "category", label: "Category" },
    { value: "uploadedBy", label: "Uploader" },
    { value: "Subject", label: "Subject" },
  ];

  // Combine books and notes for searching
  // Use useMemo if this data were large or changing, but for now regular variable is fine or outside component
  const allData = [...books, ...notes];

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filteredSuggestions = allData
        .filter((item) => {
          let fieldToSearch = "";
          switch (searchType) {
            case "Name":
              fieldToSearch = item.bookName;
              break;
            case "Author":
              fieldToSearch = item.author || "";
              break;
            case "category":
              fieldToSearch = item.category;
              break;
            case "uploadedBy":
              fieldToSearch = item.uploadedBy;
              break;
            case "Subject":
              fieldToSearch = item.category;
              break;
            default:
              fieldToSearch = item.bookName;
          }
          return (
            fieldToSearch &&
            fieldToSearch.toLowerCase().includes(searchTerm.toLowerCase())
          );
        })
        .map((item) => {
          switch (searchType) {
            case "Name":
              return item.bookName;
            case "Author":
              return item.author;
            case "category":
              return item.category;
            case "uploadedBy":
              return item.uploadedBy;
            case "Subject":
              return item.category;
            default:
              return item.bookName;
          }
        });

      const uniqueSuggestions = [...new Set(filteredSuggestions)]
        .filter(Boolean)
        .slice(0, 8);
      setSuggestions(uniqueSuggestions);
      setShowSuggestions(uniqueSuggestions.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchTerm, searchType]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const handleSearch = () => {
    setShowSuggestions(false);
    if (onSearch) {
      onSearch({ type: searchType, term: searchTerm });
    } else {
      console.log("Searching for:", searchTerm, "by", searchType);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleOptionClick = (value) => {
    setSearchType(value);
    setIsDropdownOpen(false);
    setSearchTerm("");
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
    if (onSearch) {
      onSearch({ type: searchType, term: suggestion });
    } else {
      console.log("Searching for:", suggestion, "by", searchType);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-4xl z-50">
      <div className="flex items-center w-full bg-white rounded-full shadow-md px-3 py-2 md:px-6 md:py-3 ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-[#FF7556] transition-all relative z-50">
        {/* Custom Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 md:gap-2 bg-transparent outline-none text-gray-600 font-bold cursor-pointer whitespace-nowrap text-sm md:text-base"
          >
            <span className="hidden sm:block">
              {options.find((opt) => opt.value === searchType)?.label}
            </span>
            <span className="block sm:hidden">
              {options.find((opt) => opt.value === searchType)?.label.slice(0, 3)}
            </span>

            <FontAwesomeIcon
              icon={isDropdownOpen ? faChevronUp : faChevronDown}
              className="text-[10px] md:text-xs text-gray-400"
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-10 left-0 w-32 md:w-40 bg-white shadow-xl rounded-xl py-2 flex flex-col gap-1 ring-1 ring-black/5 z-50 animate-in fade-in zoom-in-95 duration-100">
              {options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleOptionClick(opt.value)}
                  className={`text-left px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium hover:bg-orange-50 hover:text-[#FF7556] transition-colors ${searchType === opt.value
                      ? "text-[#FF7556] bg-orange-50"
                      : "text-gray-600"
                    }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="h-6 w-px md:h-8 md:w-1 rounded-2xl bg-[#FF7556] mx-2 md:mx-4"></div>

        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setShowSuggestions(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholderValue[searchType]}
          className="flex-grow outline-none bg-transparent text-gray-700 placeholder-gray-400 text-sm md:text-lg w-full min-w-0"
        />

        <button
          onClick={handleSearch}
          className="bg-[#FF7556] text-white rounded-full p-2 w-8 h-8 md:p-3 md:w-12 md:h-12 flex justify-center items-center hover:bg-[#ff6b4a] transition-transform hover:scale-105 shadow-sm ml-1 md:ml-2 shrink-0"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-sm md:text-lg" />
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-xl mt-2 py-2 ring-1 ring-black/5 z-40 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {suggestions.map((suggestion, index) => (
            <Suggestion
              key={index}
              data={suggestion}
              onClick={() => handleSuggestionClick(suggestion)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
