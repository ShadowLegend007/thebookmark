import { faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState, useRef, useEffect } from 'react';

const AccountSearchBar = ({ onSearch, onFocus }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (onSearch) {
            onSearch(searchQuery);
        }
    }, [searchQuery, onSearch]);

    const handleToggle = () => {
        if (!isExpanded) {
            setIsExpanded(true);
            if (onFocus) onFocus();
            setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
        } else {
            if (searchQuery.trim().length > 0) {
                setSearchQuery('');
            } else {
                setIsExpanded(false);
            }
        }
    };

    return (
        <div 
            className={`flex items-center p-1 rounded-full border border-[#FF7556] bg-white transition-all duration-300 ease-in-out absolute origin-right right-0 shadow-sm z-10 ${
                isExpanded ? 'w-[calc(100%-10px)] sm:w-64 md:w-80 lg:w-96' : 'w-12 mr-2'
            }`}
        >
            <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => { if (onFocus) onFocus(); }}
                placeholder="Search..."
                className={`outline-none bg-transparent text-sm text-gray-700 transition-all duration-300 ${
                    isExpanded ? 'w-full px-3 opacity-100' : 'w-0 opacity-0 px-0'
                }`}
                style={{ visibility: isExpanded ? 'visible' : 'hidden' }}
            />
            
            <button 
                onClick={handleToggle}
                className='bg-[#FF7556] hover:bg-[#e66042] transition-colors p-2 w-10 h-10 flex shrink-0 justify-center items-center rounded-full aspect-square cursor-pointer ml-auto'
            >
                <FontAwesomeIcon
                    icon={isExpanded && !searchQuery ? faXmark : faMagnifyingGlass}
                    className="text-white text-sm"
                />
            </button>
        </div>
    );
};

export default AccountSearchBar;
