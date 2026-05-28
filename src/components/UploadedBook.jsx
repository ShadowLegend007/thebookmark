import React, { useMemo, useState } from 'react'
import AccountSearchBar from './AccountSearchBar'
import { uploadedBooks } from '../assets/assets';
import UploadNotes from './UploadNotes';
import UploadBooks from './UploadBooks';

const UploadedBook = () => {
    const [selectedFilter, setSelectedFilter] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");
    const filters = ["All", "Book", "Note", "Question Paper", "Approved", "Pending", "Rejected"];
    
    const filteredMaterials = useMemo(() => {
        let result = uploadedBooks;

        if (selectedFilter !== "All") {
            result = result.filter(item => {
                if (selectedFilter === "Note") return item.type === "Note" || item.type === "Notes";
                
                // Check status filters
                if (["Approved", "Pending", "Rejected"].includes(selectedFilter)) {
                    return item.status === selectedFilter || (selectedFilter === "Pending" && !item.status);
                }

                return item.type === selectedFilter;
            });
        }

        if (searchTerm) {
            const lowerQuery = searchTerm.toLowerCase();
            result = result.filter(item => {
                const nameStr = (item.name || item.bookName || "").toLowerCase();
                const catStr = (item.category || item.categorie || "").toLowerCase();
                
                let kwMatch = false;
                if (item.keywords) {
                    if (Array.isArray(item.keywords)) {
                        kwMatch = item.keywords.some(k => k.toLowerCase().includes(lowerQuery));
                    } else if (typeof item.keywords === 'string') {
                        kwMatch = item.keywords.toLowerCase().includes(lowerQuery);
                    }
                }

                return nameStr.includes(lowerQuery) || catStr.includes(lowerQuery) || kwMatch;
            });
        }

        return result;
    }, [selectedFilter, searchTerm]);

    return (
        <div className='flex flex-col gap-2 w-full h-full overflow-hidden'>
            <div className='relative flex w-full justify-between items-center shrink-0 pr-2 h-12'>
                <h3 className="gluten text-xl md:text-2xl text-amber-700 border-l-4 border-amber-500 pl-3">
                    Uploaded
                </h3>
                <AccountSearchBar onSearch={setSearchTerm} onFocus={() => setSelectedFilter("All")} />
            </div>
            {/* filter section */}
            <div className="flex gap-2 sm:gap-3 border-b border-gray-300 pb-3 shrink-0 overflow-x-auto scrollbar-hide">
                {filters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setSelectedFilter(filter)}
                        className={`text-xs sm:text-sm px-3 py-1.5 rounded-full transition-all duration-300 whitespace-nowrap ${selectedFilter === filter
                            ? "bg-gray-800 text-white font-bold shadow-md"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-300 hover:text-black font-medium"
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
            {/* Shown data of all uploaded books */}
            <div className="flex flex-col w-full overflow-y-auto pb-4 pt-2 flex-1 pr-2">
                {filteredMaterials.length > 0 ? (
                    filteredMaterials.map((documentData, index) =>
                        documentData.type === "Note" || documentData.type === "Notes" ? (
                            <UploadNotes key={`note-${documentData.id}-${index}`} data={documentData} />
                        ) : (
                            <UploadBooks key={`book-${documentData.id}-${index}`} data={documentData} />
                        )
                    )
                ) : (
                <div className="w-full mt-5 p-2 flex flex-col items-center justify-center text-center px-4">
                    <div className="relative cursor-pointer" onClick={() => window.location.reload()}>
                        {/* Large Background Text */}
                        <h1 className="text-[100px] md:text-[170px] font-black text-black leading-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                            404
                        </h1>

                        {/* Foreground Card */}
                        <div className="relative z-10 bg-white/80 backdrop-blur-sm border-2 border-dashed border-[#FF7556] p-8 md:p-12 rounded-2xl rotate-2 hover:rotate-0 transition-transform duration-300 shadow-[8px_8px_0px_0px_#FF7556]">
                            <div className="flex justify-center mb-4">
                                <span className="text-6xl">🕵️‍♂️</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl cabin font-extrabold text-gray-800 mb-2">
                                Mission Failed.
                            </h3>
                            <p className="text-gray-600 gluten font-medium">
                                We couldn't find any matches.
                            </p>
                        </div>
                    </div>
                </div>
                )}
            </div>
        </div>
    )
}

export default UploadedBook
