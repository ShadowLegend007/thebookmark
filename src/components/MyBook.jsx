import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faXmark, faFileArrowUp, faBookmark, faList, faEdit, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Document, Page as PdfPage, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const BookCoverColor = [
  "#6a040f", "#e63946", "#1d3557", "#457b9d", "#2a9d8f", "#e76f51",
];

const PageCover = (props) => {
  const bookId = parseInt(props.id) || 1;
  let bgColor = BookCoverColor[(bookId - 1) % BookCoverColor.length];
  return (
    <div
      className={`page page-cover shadow-2xl relative overflow-hidden h-full w-full bg-cover bg-center shrink-0 bg-no-repeat`}
      id={bookId}
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: bgColor
      }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0.1) 1%, rgba(0,0,0,0.1) 2%, transparent 3%)`
        }}
      ></div>
      <div className="page-content flex flex-col items-start justify-center absolute inset-4 sm:inset-8 border-4 border-white/20 box-border z-10 transition-all duration-300">
        <div className="absolute left-0 top-0 w-2 h-full bg-black/30"></div>
        {!props.isBack && (
          <div className="w-full flex justify-end mb-4">
            <span className="bg-[#ff0] px-3 py-1 rounded-2xl text-xs font-bold text-black shadow-sm z-10">
              Book
            </span>
          </div>
        )}

        <div className="flex-grow flex flex-col items-start justify-center p-4">
          <h2 className="text-white text-2xl sm:text-4xl md:text-5xl font-bold text-left playwrite leading-tight drop-shadow-lg z-10 w-full mb-2">
            {props.children}
          </h2>
          {props.author && (
            <p className="text-white/90 font-bold text-lg md:text-xl z-10">
              {props.author}
            </p>
          )}
          <div className="w-16 h-1 bg-white/40 rounded-full z-10 mt-4"></div>
        </div>

        {!props.isBack && props.uploadedBy && (
          <div className="flex justify-start items-center text-[#fff3b0] gap-2 z-10 p-4">
            <FontAwesomeIcon icon={faFileArrowUp} className="text-sm" />
            <p className="text-sm font-medium truncate italic story_Script">
              {props.uploadedBy}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const IndexPage = ({ bookmarks, pageNotes, numPages, onNavigate, bgColor }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!isNaN(query) && parseInt(query) > 0) {
      const p = parseInt(query);
      if (p <= numPages) onNavigate(p + 1);
    }
  };

  const filteredNotes = Object.entries(pageNotes || {}).filter(([pageNum, note]) =>
    note.heading?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="page shadow-2xl relative overflow-hidden h-full w-full shrink-0 flex flex-col p-6 sm:p-10"
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0.1) 1%, rgba(0,0,0,0.1) 2%, transparent 3%)` }}
      />
      <div className="absolute left-0 top-0 w-2 h-full bg-black/30 z-10" />
      
      <div className="z-10 flex flex-col h-full w-full relative pt-2 sm:pt-4 pl-4 sm:pl-8 overflow-hidden pr-2">
        <h2 className="text-white text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 border-b-2 border-white/20 pb-2 sm:pb-4 story_Script">
          Index & Navigation
        </h2>

        {/* Universal Search Bar */}
        <form onSubmit={handleSearch} className="mb-4 sm:mb-8 w-full flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search notes or jump to page...`}
            className="flex-1 px-4 py-2 sm:py-3 rounded-lg bg-black/20 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:border-white/50 focus:bg-black/30 transition-all font-mono text-sm sm:text-base"
          />
        </form>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 flex-grow overflow-hidden pb-4">
          
          {/* Notes Section */}
          <div className="w-full md:w-1/2 flex flex-col h-1/2 md:h-full">
            <h3 className="text-white/80 text-lg sm:text-xl font-bold mb-2 sm:mb-4 uppercase tracking-widest text-xs sm:text-sm">Page Notes</h3>
            <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-2 flex-grow">
              {filteredNotes.length > 0 ? (
                filteredNotes.map(([pageNum, note]) => (
                  <button
                    key={`note_${pageNum}`}
                    onClick={() => onNavigate(parseInt(pageNum))}
                    className="w-full text-left p-3 sm:p-4 bg-black/20 hover:bg-black/40 rounded-lg transition-colors text-white border border-white/5 flex flex-col group font-serif"
                  >
                    <div className="flex justify-between items-center mb-1 w-full">
                      <span className="font-bold text-base sm:text-lg truncate pr-2">{note.heading}</span>
                      <span className="text-xs sm:text-sm bg-white/10 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap">Pg {parseInt(pageNum) - 1}</span>
                    </div>
                    <p className="text-white/60 text-xs sm:text-sm truncate w-full flex-grow-0 max-h-12">{note.content}</p>
                  </button>
                ))
              ) : (
                <div className="p-4 bg-black/10 rounded-lg border border-white/5 border-dashed text-white/50 italic text-center text-xs sm:text-sm mt-2">
                  {searchQuery ? "No matching notes found." : "No notes saved yet."}
                </div>
              )}
            </div>
          </div>

          {/* Bookmarks Section */}
          <div className="w-full md:w-1/2 flex flex-col h-1/2 md:h-full">
            <h3 className="text-white/80 text-lg sm:text-xl font-bold mb-2 sm:mb-4 uppercase tracking-widest text-xs sm:text-sm">Bookmarks</h3>
            <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-2 flex-grow">
              {(() => {
                const filteredBookmarks = (bookmarks || []).filter((b) => {
                  const isObj = typeof b === 'object';
                  const heading = isObj ? (b.heading || "") : "";
                  const pageNum = isObj ? b.page : b;
                  return heading.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         `page ${pageNum - 1}`.includes(searchQuery.toLowerCase());
                });

                return filteredBookmarks.length > 0 ? (
                  filteredBookmarks.map((b) => {
                    const isObj = typeof b === 'object';
                    const pageNum = isObj ? b.page : b;
                    const heading = isObj ? b.heading : "";
                    return (
                      <button
                        key={`bm_${pageNum}`}
                        onClick={() => onNavigate(pageNum)}
                        className="w-full text-left px-4 sm:px-5 py-3 sm:py-4 bg-black/20 hover:bg-black/40 rounded-lg transition-colors text-white border border-white/5 flex justify-between items-center group font-serif"
                      >
                        <div className="flex flex-col">
                          <span className="text-base sm:text-lg">{heading ? heading : `Page ${pageNum - 1}`}</span>
                          {heading && <span className="text-xs text-white/50">Page {pageNum - 1}</span>}
                        </div>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs sm:text-sm bg-white/10 px-2 sm:px-3 py-1 rounded-full shrink-0">Jump &rarr;</span>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-4 bg-black/10 rounded-lg border border-white/5 border-dashed text-white/50 italic text-center text-xs sm:text-sm mt-2">
                    {searchQuery ? "No matching bookmarks found." : "No bookmarks saved yet."}
                  </div>
                );
              })()}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const Page = (props) => {
  return (
    <div
      className="page bg-[#fdfbf7] shadow-inner relative flex flex-col shrink-0"
      style={{
        width: '100%',
        height: '100%'
      }}
    >
      <div className="page-content flex flex-col w-full h-full p-6 sm:p-10 md:p-12 relative overflow-hidden">
        <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-2">
          <span className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest font-sans">Chapter {props.chapter || 1}</span>
          <span className="text-gray-400 text-xs sm:text-sm font-serif italic">Page {props.number}</span>
        </div>
        <div className="page-text text-gray-800 text-base sm:text-lg md:text-xl leading-relaxed font-serif text-justify flex-grow overflow-y-auto pr-2 custom-scrollbar">
          {props.children}
        </div>
        <div className="page-footer absolute bottom-4 sm:bottom-6 left-0 w-full text-center">
          <span className="text-gray-400 text-xs sm:text-sm font-medium">{props.number}</span>
        </div>
      </div>
    </div>
  ); 
};

const MyBook = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookData = location.state?.data;

  const currentBook = bookData || {
    id: 1,
    bookName: "THE BOOK TITLE",
    author: "Unknown Author",
    uploadedBy: "Unknown",
    description: "Lorem ipsum dolor sit amet...",
    book: null, 
  };

  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const [currentPage, setCurrentPage] = useState(0);
  const [bookmarks, setBookmarks] = useState([]);
  const [pageNotes, setPageNotes] = useState({});
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [editingNote, setEditingNote] = useState({ heading: "", content: "" });
  const [showBookmarkModal, setShowBookmarkModal] = useState(false);
  const [bookmarkHeading, setBookmarkHeading] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pdfError, setPdfError] = useState(false);
  const [showBookmarkMenu, setShowBookmarkMenu] = useState(false);

  // Load data on mount
  useEffect(() => {
    const savedBookmarks = localStorage.getItem(`bookmarks_${currentBook.id}`);
    if (savedBookmarks) {
      setBookmarks(JSON.parse(savedBookmarks));
    }
    const savedNotes = localStorage.getItem(`notes_${currentBook.id}`);
    if (savedNotes) {
      setPageNotes(JSON.parse(savedNotes));
    }
  }, [currentBook.id]);

  const openNoteModal = () => {
    if (pageNotes[currentPage]) {
      setEditingNote(pageNotes[currentPage]);
    } else {
      setEditingNote({ heading: "", content: "" });
    }
    setShowNoteModal(true);
  };

  const saveNote = () => {
    if (!editingNote.heading.trim()) return;
    const updatedNotes = { ...pageNotes, [currentPage]: editingNote };
    setPageNotes(updatedNotes);
    localStorage.setItem(`notes_${currentBook.id}`, JSON.stringify(updatedNotes));
    setShowNoteModal(false);
  };

  const deleteNote = () => {
    const updatedNotes = { ...pageNotes };
    delete updatedNotes[currentPage];
    setPageNotes(updatedNotes);
    localStorage.setItem(`notes_${currentBook.id}`, JSON.stringify(updatedNotes));
    setShowNoteModal(false);
  };

  const isBookmarked = useCallback((page) => {
    return bookmarks.some(b => (typeof b === 'object' ? b.page : b) === page);
  }, [bookmarks]);

  const toggleBookmark = () => {
    if (isBookmarked(currentPage)) {
      const newBookmarks = bookmarks.filter(b => (typeof b === 'object' ? b.page : b) !== currentPage);
      setBookmarks(newBookmarks);
      localStorage.setItem(`bookmarks_${currentBook.id}`, JSON.stringify(newBookmarks));
    } else {
      setBookmarkHeading("");
      setShowBookmarkModal(true);
    }
  };

  const saveBookmark = () => {
    let heading = bookmarkHeading.trim();
    const newBookmarks = [...bookmarks, { page: currentPage, heading: heading }].sort((a, b) => {
      const pageA = typeof a === 'object' ? a.page : a;
      const pageB = typeof b === 'object' ? b.page : b;
      return pageA - pageB;
    });
    setBookmarks(newBookmarks);
    localStorage.setItem(`bookmarks_${currentBook.id}`, JSON.stringify(newBookmarks));
    setShowBookmarkModal(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getBookDimensions = () => {
    const { width: windowWidth, height: windowHeight } = windowDimensions;
    const aspectRatio = 0.7071;
    const maxWidth = windowWidth * 0.96;
    const maxHeight = windowHeight * 0.92;

    const pageHeight = Math.min(maxHeight, maxWidth / aspectRatio);
    const pageWidth = pageHeight * aspectRatio;

    return {
      width: pageWidth,
      height: pageHeight,
      isMobile: windowWidth < 640
    };
  };

  const { width: bookWidth, height: bookHeight, isMobile } = getBookDimensions();

  const generatePages = () => {
    let pgs = [];
    pgs.push(<PageCover key="cover" id={currentBook.id} author={currentBook.author} uploadedBy={currentBook.uploadedBy}>{currentBook.bookName}</PageCover>);
    
    const bookId = parseInt(currentBook.id) || 1;
    let bgColor = BookCoverColor[(bookId - 1) % BookCoverColor.length];

    pgs.push(
      <IndexPage 
        key="index" 
        bookmarks={bookmarks} 
        pageNotes={pageNotes}
        numPages={numPages || 2} 
        onNavigate={setCurrentPage} 
        bgColor={bgColor} 
      />
    );

    if (currentBook.book && !pdfError) {
      if (numPages) {
        for (let i = 1; i <= numPages; i++) {
          pgs.push(
            <div key={`pdf_${i}`} className="w-full h-full flex flex-col items-center justify-center bg-[#fdfbf7] shadow-inner relative overflow-hidden shrink-0">
               <div className="flex justify-between items-center w-full border-b border-gray-200 pb-2 absolute top-4 sm:top-6 px-6 sm:px-10 z-10 bg-[#fdfbf7]/90 backdrop-blur-sm">
                 <span className="text-gray-400 text-xs sm:text-sm uppercase tracking-widest font-sans truncate pr-4">{currentBook.bookName}</span>
                 <span className="text-gray-400 text-xs sm:text-sm font-serif italic">Page {i} of {numPages}</span>
               </div>
               
               <div className="flex-grow flex items-center justify-center w-full h-full pt-16 pb-12 overflow-hidden px-2 sm:px-6">
                 {Math.abs(currentPage - (i + 1)) <= 2 ? (
                   <PdfPage 
                     pageNumber={i} 
                     width={bookWidth * 0.9} 
                     renderTextLayer={false} 
                     renderAnnotationLayer={false}
                     className="shadow-md"
                     loading={
                       <div className="flex items-center justify-center w-full h-full mt-10">
                         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-600"></div>
                       </div>
                     }
                   />
                 ) : (
                   <div className="w-full h-full bg-gray-50/50 rounded-md shadow-sm"></div>
                 )}
               </div>
            </div>
          );
        }
      } else {
        pgs.push(
          <div key="loading" className="w-full h-full flex flex-col items-center justify-center bg-[#fdfbf7] shadow-inner">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600 mb-4"></div>
            <p className="text-gray-500 font-serif">Loading Book...</p>
          </div>
        );
      }
    } else {
      pgs.push(
        <Page key="1" number={1}>
          <p className="mb-4 first-letter:text-5xl first-letter:font-bold first-letter:text-yellow-700 first-letter:float-left first-letter:mr-3 first-letter:leading-none">
            {currentBook.description?.[0] || 'L'}
          </p>
          <p className="mb-4 text-justify">
            {currentBook.description?.slice(1) || "orem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}
          </p>
        </Page>
      );
      pgs.push(
        <Page key="2" number={2}>
          <p className="mb-4 text-justify">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p className="mb-4 text-justify">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
            totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </Page>
      );
    }
    
    pgs.push(<PageCover key="back" id={currentBook.id} isBack={true}>THE END</PageCover>);
    return pgs;
  };

  const pages = generatePages();

  const handleNext = useCallback(() => {
    setCurrentPage(prev => Math.min(prev + 1, pages.length - 1));
  }, [pages.length]);

  const handlePrev = useCallback(() => {
    setCurrentPage(prev => Math.max(prev - 1, 0));
  }, []);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight" || e.code === "Space") {
        if (e.code === "Space") e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "Escape") {
        navigate(-1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, navigate]);

  return (
    <div className="fixed top-0 z-100 left-0 h-screen w-screen bg-black/90 flex flex-col justify-center items-center backdrop-blur-xl">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-start gap-2 sm:gap-4 z-[60]">
        
        {/* Bookmarks Menu */}
        <div className="relative">
          <button
            className={`text-white/60 hover:text-white hover:bg-white/10 rounded-full p-3 transition-all ${showBookmarkMenu ? 'bg-white/10 text-white' : ''}`}
            onClick={() => setShowBookmarkMenu(!showBookmarkMenu)}
            title="Bookmarks Menu"
          >
            <FontAwesomeIcon icon={faList} className="text-xl sm:text-2xl" />
          </button>
          
          {showBookmarkMenu && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-black/70 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden shadow-2xl flex flex-col z-[70]">
              <div className="p-3 border-b border-white/10 text-white font-bold text-sm bg-white/20">Bookmarks</div>
              <div className="max-h-60 overflow-y-auto custom-scrollbar">
                {bookmarks.length > 0 ? (
                  bookmarks.map((b) => {
                    const isObj = typeof b === 'object';
                    const pageNum = isObj ? b.page : b;
                    const heading = isObj ? b.heading : "";
                    return (
                      <button
                        key={`menu_bm_${pageNum}`}
                        className="w-full text-left px-4 py-3 text-white/80 hover:bg-white/20 hover:text-white transition-colors text-sm border-b border-white/5 last:border-0 flex justify-between items-center group"
                        onClick={() => {
                          setCurrentPage(pageNum);
                          setShowBookmarkMenu(false);
                        }}
                      >
                        <div className="flex flex-col truncate pr-2">
                          <span>{heading || `Page ${pageNum - 1}`}</span>
                          {heading && <span className="text-xs text-white/50 opacity-80 mt-0.5">Page {pageNum - 1}</span>}
                        </div>
                        <FontAwesomeIcon icon={faBookmark} className="text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity text-xs shrink-0" />
                      </button>
                    );
                  })
                ) : (
                  <div className="px-4 py-6 text-white/50 text-xs italic text-center">No bookmarks added yet</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Note Button */}
        {currentPage > 1 && currentPage < pages.length - 1 && (
          <button
            className={`rounded-full p-3 transition-all ${pageNotes[currentPage] ? 'text-yellow-400 bg-white/10 hover:bg-white/20' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
            onClick={openNoteModal}
            title={pageNotes[currentPage] ? "View/Edit Note" : "Add Note"}
          >
            <FontAwesomeIcon icon={faEdit} className="text-xl sm:text-2xl" />
          </button>
        )}

        {/* Toggle Bookmark Button */}
        {currentPage > 1 && currentPage < pages.length - 1 && (
          <button
            className={`rounded-full p-3 transition-all ${isBookmarked(currentPage) ? 'text-yellow-400 bg-white/10' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
            onClick={toggleBookmark}
            title={isBookmarked(currentPage) ? "Remove Bookmark" : "Add Bookmark"}
          >
            <FontAwesomeIcon icon={faBookmark} className="text-xl sm:text-2xl" />
          </button>
        )}

        {/* Close Button */}
        <button
          className="text-white/60 hover:text-white hover:bg-white/10 rounded-full p-3 transition-all"
          onClick={() => navigate(-1)}
          title="Close Reader"
        >
          <FontAwesomeIcon icon={faXmark} className="text-2xl sm:text-3xl" />
        </button>
      </div>

      <div className="relative flex items-center justify-center w-full h-full p-2 gap-2 sm:gap-4 overflow-hidden">
        {/* Previous Button (Desktop) */}
        {!isMobile && (
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`
                hidden sm:flex justify-center items-center shrink-0
                w-12 h-12 md:w-16 md:h-16 rounded-full 
                backdrop-blur-sm transition-all duration-300 shadow-lg border border-white/10
                ${currentPage === 0 
                  ? 'bg-white/5 text-white/30 cursor-not-allowed' 
                  : 'bg-white/5 hover:bg-white/20 text-white/80 hover:text-white active:scale-95'}
            `}
            title="Previous Page"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="text-xl md:text-2xl" />
          </button>
        )}

        {/* Book Container with Slide Transition */}
        <div 
          className="relative shadow-2xl rounded-lg overflow-hidden shrink-0 bg-[#fdfbf7]" 
          style={{ width: bookWidth, height: bookHeight }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {currentBook.book && !pdfError ? (
            <Document 
              file={currentBook.book} 
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={(err) => {
                console.error("PDF load error:", err);
                setPdfError(true);
              }}
              className="w-full h-full"
            >
               <div 
                 className="absolute top-0 left-0 h-full flex transition-transform duration-500 ease-in-out"
                 style={{ width: `${pages.length * 100}%`, transform: `translateX(-${(currentPage / pages.length) * 100}%)` }}
               >
                 {pages.map((pageContent, index) => (
                    <div key={index} className="h-full" style={{ width: `${100 / pages.length}%` }}>
                      {pageContent}
                    </div>
                 ))}
               </div>
            </Document>
          ) : (
             <div 
               className="absolute top-0 left-0 h-full flex transition-transform duration-500 ease-in-out"
               style={{ width: `${pages.length * 100}%`, transform: `translateX(-${(currentPage / pages.length) * 100}%)` }}
             >
               {pages.map((pageContent, index) => (
                  <div key={index} className="h-full" style={{ width: `${100 / pages.length}%` }}>
                    {pageContent}
                  </div>
               ))}
             </div>
          )}
        </div>

        {/* Next Button (Desktop) */}
        {!isMobile && (
          <button
            onClick={handleNext}
            disabled={currentPage === pages.length - 1}
            className={`
                hidden sm:flex justify-center items-center shrink-0
                w-12 h-12 md:w-16 md:h-16 rounded-full 
                backdrop-blur-sm transition-all duration-300 shadow-lg border border-white/10
                ${currentPage === pages.length - 1 
                  ? 'bg-white/5 text-white/30 cursor-not-allowed' 
                  : 'bg-white/5 hover:bg-white/20 text-white/80 hover:text-white active:scale-95'}
            `}
            title="Next Page"
          >
            <FontAwesomeIcon icon={faChevronRight} className="text-xl md:text-2xl" />
          </button>
        )}
      </div>

      {/* Helper Text */}
      <p className="text-white/40 text-xs sm:text-sm animate-pulse font-light tracking-wide mt-2">
        {isMobile ? "Swipe to flip or tap controls" : "Click arrow keys to navigate"}
      </p>

      {/* Mobile Controls */}
      <div className="flex sm:hidden w-full justify-between items-center px-8 pb-8 pt-2">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className={`p-4 rounded-full transition-colors ${currentPage === 0 ? 'bg-white/5 text-white/30' : 'bg-white/10 text-white active:bg-white/20'}`}
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <div className="text-white/60 text-sm font-mono">
          {Math.max(0, currentPage - 1)} / {Math.max(1, pages.length - 3)}
        </div>
        <button
          onClick={handleNext}
          disabled={currentPage === pages.length - 1}
          className={`p-4 rounded-full transition-colors ${currentPage === pages.length - 1 ? 'bg-white/5 text-white/30' : 'bg-white/10 text-white active:bg-white/20'}`}
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      {/* Bookmark Edit Modal */}
      {showBookmarkModal && (
        <div className="absolute inset-0 z-[150] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#fdfbf7] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-yellow-800/20">
            <div className="bg-yellow-800 text-white px-6 py-4 flex justify-between items-center">
              <h3 className="font-bold text-lg playwrite">Bookmark Page {currentPage - 1}</h3>
              <button onClick={() => setShowBookmarkModal(false)} className="text-white/70 hover:text-white transition-colors">
                <FontAwesomeIcon icon={faXmark} className="text-xl" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">Bookmark Heading (Optional)</label>
                <input 
                  type="text" 
                  value={bookmarkHeading} 
                  onChange={(e) => setBookmarkHeading(e.target.value)} 
                  maxLength={50}
                  placeholder="e.g. Important Chapter"
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent font-serif"
                  autoFocus
                />
                <p className="text-gray-500 text-xs mt-1 text-right">{bookmarkHeading.length}/50</p>
              </div>
            </div>
            <div className="bg-gray-100 px-6 py-4 border-t border-gray-200 flex justify-end gap-2">
              <button onClick={() => setShowBookmarkModal(false)} className="text-gray-600 hover:bg-gray-200 px-4 py-2 rounded transition-colors font-bold text-sm">Cancel</button>
              <button 
                onClick={saveBookmark} 
                className="bg-yellow-700 hover:bg-yellow-800 text-white px-6 py-2 rounded transition-colors font-bold text-sm shadow-md"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Note Edit Modal */}
      {showNoteModal && (
        <div className="absolute inset-0 z-[150] bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
          <div className="bg-[#fdfbf7] w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-yellow-800/20">
            <div className="bg-yellow-800 text-white px-6 py-4 flex justify-between items-center">
              <h3 className="font-bold text-lg playwrite">Page {currentPage - 1} Note</h3>
              <button onClick={() => setShowNoteModal(false)} className="text-white/70 hover:text-white transition-colors">
                <FontAwesomeIcon icon={faXmark} className="text-xl" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">Note Heading</label>
                <input 
                  type="text" 
                  value={editingNote.heading} 
                  onChange={(e) => setEditingNote({...editingNote, heading: e.target.value})} 
                  placeholder="e.g. Important Detail"
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent font-serif"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2 uppercase tracking-wide">Content</label>
                <textarea 
                  value={editingNote.content} 
                  onChange={(e) => setEditingNote({...editingNote, content: e.target.value})} 
                  placeholder="Jot down your thoughts on this page..."
                  rows={5}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-transparent font-serif resize-none"
                />
              </div>
            </div>
            <div className="bg-gray-100 px-6 py-4 border-t border-gray-200 flex justify-between items-center">
              {pageNotes[currentPage] ? (
                <button onClick={deleteNote} className="text-red-600 hover:bg-red-50 px-4 py-2 rounded transition-colors flex items-center gap-2 font-bold text-sm">
                  <FontAwesomeIcon icon={faTrash} /> Delete
                </button>
              ) : <div></div>}
              <div className="flex gap-2">
                <button onClick={() => setShowNoteModal(false)} className="text-gray-600 hover:bg-gray-200 px-4 py-2 rounded transition-colors font-bold text-sm">Cancel</button>
                <button 
                  onClick={saveNote} 
                  disabled={!editingNote.heading.trim()}
                  className={`px-6 py-2 rounded transition-colors font-bold text-sm shadow-md ${!editingNote.heading.trim() ? 'bg-gray-400 text-gray-200 cursor-not-allowed' : 'bg-yellow-700 hover:bg-yellow-800 text-white'}`}
                >
                  Save Note
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBook;
