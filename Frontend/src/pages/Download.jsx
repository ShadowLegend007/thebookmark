import React from "react";
import SearchBar from "../components/SearchBar";
import { books, notes } from "../assets/assets";
import NotesLooks from "../components/NotesLooks";
import BookLooks from "../components/BookLooks";
import { useLocation } from "react-router-dom";
import '../css/book.css'


const Download = () => {
  const [searchParams, setSearchParams] = React.useState({
    type: "Name",
    term: "",
  });
  const [selectedFilter, setSelectedFilter] = React.useState("All");
  const location = useLocation();

  React.useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get("type");
    const term = params.get("term");
    const filter = params.get("filter");

    if (term) {
      setSearchParams({ type: type || "Name", term: term });
    }
    if (filter) {
      setSelectedFilter(filter);
    }
  }, [location.search]);

  const allMaterials = React.useMemo(
    () =>
      [
        ...books.map((item) => ({ ...item, dataFrom: "book" })),
        ...notes.map((item) => ({ ...item, dataFrom: "note" })),
      ].sort((a, b) => {
        // Convert 'DD-MM-YYYY HH:MM:SS' to Date object for comparison
        const parseDate = (dateStr) => {
          const [datePart, timePart] = dateStr.split(" ");
          const [day, month, year] = datePart.split("-");
          return new Date(`${year}-${month}-${day}T${timePart}`);
        };
        return parseDate(b.uploadOn) - parseDate(a.uploadOn); // Descending (Newest first)
      }),
    [],
  );

  const filteredMaterials = React.useMemo(() => {
    let materials = allMaterials;

    // First, filter by type (Tab selection)
    if (selectedFilter !== "All") {
      materials = materials.filter((item) => {
        if (selectedFilter === "Book") return item.dataFrom === "book";
        if (selectedFilter === "Note") return item.dataFrom === "note";
        if (selectedFilter === "Question Paper")
          return item.dataFrom === "question_paper";
        return true;
      });
    }

    // Then, filter by search term
    if (!searchParams.term) return materials;

    const term = searchParams.term.toLowerCase();
    return materials.filter((item) => {
      let fieldToCheck = "";
      switch (searchParams.type) {
        case "Name":
          fieldToCheck = item.bookName;
          break;
        case "Author":
          fieldToCheck = item.author || "";
          break;
        case "category":
          fieldToCheck = item.category;
          break;
        case "uploadedBy":
          fieldToCheck = item.uploadedBy;
          break;
        case "Subject":
          fieldToCheck = item.category;
          break;
        default:
          fieldToCheck = item.bookName;
      }
      return fieldToCheck?.toLowerCase().includes(term);
    });
  }, [allMaterials, searchParams, selectedFilter]);

  const handleSearch = (params) => {
    setSearchParams(params);
  };

  const filters = ["All", "Book", "Note", "Question Paper"];
  return (
    <div className="h-full w-full flex flex-col relative z-10 animate-fade-in-up">
      <div className="pt-28 sm:pt-16 pr-3 sm:pr-4 lg:pr-12 pl-3 sm:pl-5 pb-2 shrink-0 z-20 flex flex-col gap-2 sm:gap-3">
        <h2
          className="text-xl sm:text-4xl cabin cursor-pointer w-fit"
          onClick={() => window.location.reload()}
        >
          Download
        </h2>
        <SearchBar onSearch={handleSearch} />
        <div className="flex gap-4 sm:gap-8 border-b border-gray-300 pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`text-sm sm:text-lg transition-colors duration-200 ${selectedFilter === filter
                  ? "font-bold text-black border-b-2 border-black -mb-2.5"
                  : "text-gray-500 hover:text-black"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 min-h-0 w-full overflow-y-auto scrollbar-hide">
        <div className="flex flex-col pr-3 sm:pr-4 lg:pr-12 pl-3 sm:pl-5 pt-2 pb-8 sm:pb-10 min-h-full">
      <div className="book-grid">
        {filteredMaterials.length > 0 ? (
          filteredMaterials.map((documentData, index) =>
            documentData.dataFrom === "note" ? (
              <NotesLooks
                key={`note-${documentData.id}-${index}`}
                data={documentData}
              />
            ) : (
              <BookLooks
                key={`book-${documentData.id}-${index}`}
                data={documentData}
              />
            ),
          )
        ) : (
          <div className="w-full mt-10 sm:mt-20 flex flex-col items-center justify-center text-center px-4">
            <div className="relative cursor-pointer max-w-[85vw] sm:max-w-[80vw]" onClick={() => window.location.reload()}>
              {/* Large Background Text */}
              <h1 className="text-[70px] sm:text-[100px] md:text-[150px] font-black text-gray-200 leading-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
                404
              </h1>

              {/* Foreground Card */}
              <div className="relative z-10 bg-white/90 backdrop-blur-sm border-2 border-dashed border-[#FF7556] p-6 sm:p-8 md:p-12 rounded-2xl rotate-2 hover:rotate-0 transition-transform duration-300 shadow-[6px_6px_0px_0px_#FF7556] w-full">
                <div className="flex justify-center mb-3 sm:mb-4">
                  <span className="text-4xl sm:text-6xl">🕵️‍♂️</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl cabin font-extrabold text-gray-800 mb-1 sm:mb-2 text-nowrap">
                  Mission Failed.
                </h3>
                <p className="text-sm sm:text-base text-gray-600 gluten font-medium">
                  We couldn't find any matches.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      </div>
      </div>
    </div>
  );
};

export default Download;
