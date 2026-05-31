import React, { useState } from "react";
import HTMLFlipBook from 'react-pageflip';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faBookOpen, 
  faMagnifyingGlassPlus, 
  faMagnifyingGlassMinus, 
  faXmark 
} from "@fortawesome/free-solid-svg-icons";
import { useFlipBookLayout } from "../hooks/useFlipBookLayout";

const bookData = [{
  id:1,
  heading:"Developers",
  description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum repudiandae nulla unde, quam at, repellat nostrum consequuntur quasi, quod magni laudantium officia placeat. Quis maxime eius quo, similique molestias aut.",
  image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop",
  writer:"Rajdeep Pal",
  date:"2026-03-26" 
},{
  id:2,
  heading:"Features",
  subHeading:"Core Capabilities",
  description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum repudiandae nulla unde, quam at, repellat nostrum consequuntur quasi, quod magni laudantium officia placeat. Quis maxime eius quo, similique molestias aut. Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
  writer:"Rajdeep Pal",
  date:"2026-03-29"
}]

const Page = React.forwardRef(({ cornerStyle = "single", ...props }, ref) => {
  const cornerClasses = {
    "cover-front": "rounded-r-2xl",
    "cover-back": "rounded-l-2xl",
    left: "rounded-l-xl",
    right: "rounded-r-xl",
    single: "rounded-xl",
  };

  return (
    <div className="page" ref={ref} style={props.style} onClick={props.onClick}>
      <div 
        className={`w-full h-full bg-white overflow-hidden shadow-inner flex flex-col min-w-0 ${cornerClasses[cornerStyle] || cornerClasses.single} ${props.className || ''}`} 
        style={props.bgColor ? { backgroundColor: props.bgColor } : {}}
      >
        {props.children}
      </div>
    </div>
  );
});

const HelpBook = ({ data }) => {
  const [zoomedImage, setZoomedImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const TOTAL_PAGES = 2 + bookData.length + 4;
  const {
    bookRef,
    containerRef,
    currentPage,
    pageWidth,
    pageHeight,
    translateX,
    bookContainerWidth,
    isSinglePageLayout,
    isFlipping,
    handleFlip,
    handleOrientationChange,
    handleInit,
    handleChangeState,
    isReady,
  } = useFlipBookLayout(TOTAL_PAGES);

  const BookCoverColor = ["#e76f51", "#2a9d8f", "#e9c46a", "#264653"];
  const bgColor = data?.id ? BookCoverColor[(data.id - 1) % BookCoverColor.length] : BookCoverColor[0];

  const handleImageClick = (e, imgUrl) => {
    e.stopPropagation();
    setZoomedImage(imgUrl);
    setZoomLevel(1);
  };

  return (
    <>
      <div
        ref={containerRef}
        className="flip-book-outer h-full w-full"
      >
        {isReady && (
          <div
            className="flip-book-container transition-transform duration-700 ease-in-out shrink-0 mx-auto"
            style={{
              width: bookContainerWidth,
              height: pageHeight,
              transform: `translateX(${translateX}px)`,
            }}
          >
            <HTMLFlipBook
              width={pageWidth}
              height={pageHeight}
              size="stretch"
              minWidth={pageWidth}
              maxWidth={pageWidth}
              minHeight={pageHeight}
              maxHeight={pageHeight}
              maxShadowOpacity={0.3}
              showCover={true}
              usePortrait={true}
              autoSize={false}
              flippingTime={800}
              mobileScrollSupport={true}
              className={`flip-book-view ${isFlipping ? "is-flipping" : ""}`}
              ref={bookRef}
              onFlip={handleFlip}
              onChangeOrientation={handleOrientationChange}
              onInit={handleInit}
              onChangeState={handleChangeState}
            >
          {/* PAGE 1: FRONT COVER */}
          <Page 
            cornerStyle={isSinglePageLayout ? "single" : "cover-front"}
            className="border-l-2 border-black/10 cursor-pointer" 
            bgColor={bgColor}
            onClick={() => {
              if (currentPage === 0) bookRef.current?.pageFlip()?.flipNext();
            }}
          >
            <div className="flex flex-col h-full w-full min-w-0 bg-gradient-to-br from-white/10 to-transparent p-3 sm:p-4 page-content-animate">
              <div className="w-full flex justify-end pr-1">
                <p className="bg-yellow-400 px-3 py-1 rounded-full w-fit text-[10px] md:text-xs font-extrabold text-gray-900 shadow-sm border border-yellow-500/50">
                  ? Support
                </p>
              </div>
              
              <div className="flex-1 flex flex-col justify-center items-center">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex justify-center items-center mb-6 shadow-inner backdrop-blur-sm border border-white/30">
                  <FontAwesomeIcon icon={faBookOpen} className="text-3xl md:text-4xl text-white drop-shadow-md" />
                </div>
                
                <h2 className="text-white text-[24px] sm:text-[36px] md:text-[40px] font-extrabold text-center playwrite leading-tight drop-shadow-lg tracking-wide uppercase">
                  Help <br/> Guide
                </h2>
              </div>
            </div>
          </Page>

          {/* PAGE 2: INSIDE COVER (INDEX) */}
          <Page cornerStyle={isSinglePageLayout ? "single" : "left"} className="bg-zinc-50 border-r border-zinc-200">
            <div className="flex flex-col h-full w-full min-w-0 text-zinc-900 pt-3 sm:pt-5 pb-4 sm:pb-8 px-2 sm:px-4 bg-zinc-50/50">
              <div className="flex items-center justify-center pb-4 border-b-2 border-zinc-200 shrink-0">
                <h2 className="text-[20px] md:text-[24px] font-extrabold tracking-widest uppercase text-zinc-800">
                  Index
                </h2>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-4 pt-4 pr-2">
                {bookData.map((item, index) => (
                  <div key={item.id} className="flex justify-between items-end group cursor-pointer hover:bg-zinc-200 p-2 -mx-2 rounded-lg transition-colors" onClick={() => bookRef.current.pageFlip().turnToPage(index + 2)}>
                    <div className="flex items-center gap-3 overflow-hidden">
                      <span className="text-zinc-500 font-bold text-sm leading-none">{index + 1}.</span>
                      <h3 className="font-bold text-sm md:text-base truncate text-zinc-700 group-hover:text-zinc-900 leading-none">{item.heading}</h3>
                    </div>
                    <div className="flex-1 border-b-[2px] border-dotted border-zinc-300 mx-3 mb-1"></div>
                    <span className="text-xs font-extrabold text-zinc-500 leading-none">p.{index + 1}</span>
                  </div>
                ))}
              </div>
              
              <div className="absolute bottom-4 left-0 w-full text-center">
                <span className="text-[9px] font-extrabold tracking-widest uppercase text-zinc-400">Table of Contents</span>
              </div>
            </div>
          </Page>

          {/* PAGES 3+: CONTENT */}
          {bookData.map((item, index) => (
            <Page key={item.id} cornerStyle={isSinglePageLayout ? "single" : index % 2 === 0 ? "left" : "right"} className="bg-white">
              <div className="flex flex-col h-full w-full min-w-0 text-zinc-800 pt-3 sm:pt-5 pb-4 sm:pb-8 px-2 sm:px-4">
                <div className="flex justify-between items-end pb-2 sm:pb-3 border-b-2 border-zinc-200 shrink-0 mb-2 sm:mb-4 gap-2">
                  <h2 className="text-[14px] sm:text-[18px] md:text-[22px] font-extrabold text-zinc-900 truncate leading-none uppercase tracking-wide min-w-0">
                    {item.heading}
                  </h2>
                  <span className="text-[10px] font-extrabold text-zinc-400 whitespace-nowrap leading-none uppercase">
                    p.{index + 1}
                  </span>
                </div>
                
                {item.subHeading && (
                  <h3 className="text-[14px] md:text-[16px] font-bold text-zinc-500 mb-3 shrink-0">
                    {item.subHeading}
                  </h3>
                )}
                
                <div className="flex-1 min-h-0 overflow-y-auto pr-1 sm:pr-2 text-[11px] sm:text-[12px] md:text-[14px] leading-relaxed text-zinc-700 font-medium">
                  <p className="text-justify mb-4">{item.description}</p>
                  
                  {item.image && (
                    <img 
                      src={item.image} 
                      alt="Help Reference"
                      className="w-full h-auto rounded-md shadow-sm border border-zinc-200 cursor-zoom-in my-3 object-cover max-h-[120px]"
                      onClick={(e) => handleImageClick(e, item.image)}
                    />
                  )}

                  <div className="flex flex-col items-end mt-4 mb-4 border-t border-zinc-100 pt-3 text-[10px] md:text-[11px] font-bold text-zinc-400 italic">
                    <span className="text-zinc-600">- {item.writer || "Unknown Writer"}</span>
                    <span className="mt-0.5">{item.date || ""}</span>
                  </div>
                </div>
              </div>
            </Page>
          ))}

          {/* FINAL CONTENT PAGE */}
          <Page cornerStyle={isSinglePageLayout ? "single" : "left"} className="bg-zinc-800">
            <div className="flex flex-col h-full w-full min-w-0 justify-center items-center text-white pb-4 sm:pb-8 p-3 sm:p-4 bg-gradient-to-t from-black/30 to-transparent">
              <FontAwesomeIcon icon={faBookOpen} className="text-4xl md:text-5xl opacity-90 mb-6 drop-shadow-xl" />
              <h1 className="text-2xl md:text-3xl font-extrabold playwrite text-center leading-[1.3] drop-shadow-2xl px-2">
                GO for better<br/>Experience.
              </h1>
            </div>
          </Page>

          {/* EXTRA PAGE 1 */}
          <Page cornerStyle={isSinglePageLayout ? "single" : "right"} className="bg-zinc-100 flex justify-center items-center">
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Almost There</p>
          </Page>

          {/* EXTRA PAGE 2 */}
          <Page cornerStyle={isSinglePageLayout ? "single" : "left"} className="bg-zinc-100 flex justify-center items-center">
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">The End</p>
          </Page>

          {/* BACK COVER */}
          <Page 
            cornerStyle={isSinglePageLayout ? "single" : "cover-back"}
            className="border-r-2 border-black/10 cursor-pointer group" 
            bgColor={bgColor}
            onClick={() => bookRef.current?.pageFlip()?.turnToPage(0)}
          >
             <div className="flex flex-col justify-center items-center h-full w-full opacity-50 group-hover:opacity-100 transition-opacity">
               <FontAwesomeIcon icon={faBookOpen} className="text-6xl text-white/50 group-hover:text-white transition-colors" />
               <p className="text-white mt-4 font-bold tracking-widest uppercase text-xs">Click to Close</p>
             </div>
          </Page>

            </HTMLFlipBook>
          </div>
        )}
      </div>

      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div 
          className="fixed inset-0 z-[9999] flex flex-col justify-center items-center bg-black/85 backdrop-blur-sm p-4"
          onClick={(e) => { e.stopPropagation(); setZoomedImage(null); setZoomLevel(1); }}
        >
          {/* Zoom Controls */}
          <div className="absolute top-6 right-6 flex items-center gap-4 text-white p-3 rounded-full bg-black/50 border border-white/20 shadow-xl" onClick={(e) => e.stopPropagation()}>
             <FontAwesomeIcon 
               icon={faMagnifyingGlassMinus} 
               className="cursor-pointer text-xl hover:text-blue-400 transition-colors" 
               onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.5))} 
             />
             <span className="font-bold text-sm w-12 text-center text-zinc-300 select-none">
               {Math.round(zoomLevel * 100)}%
             </span>
             <FontAwesomeIcon 
               icon={faMagnifyingGlassPlus} 
               className="cursor-pointer text-xl hover:text-blue-400 transition-colors" 
               onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 3))} 
             />
             <div className="w-px h-6 bg-white/20 mx-1"></div>
             <FontAwesomeIcon 
               icon={faXmark} 
               className="cursor-pointer text-2xl hover:text-red-400 transition-colors" 
               onClick={() => { setZoomedImage(null); setZoomLevel(1); }} 
             />
          </div>
          
          <div 
            className="overflow-auto max-w-full max-h-[85vh] rounded-lg shadow-2xl [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar-thumb]:bg-white/30 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent" 
            onClick={(e) => e.stopPropagation()}
            style={{ touchAction: 'none' }}
          >
             <img 
               src={zoomedImage} 
               alt="Zoomed Reference"
               style={{ 
                 transform: `scale(${zoomLevel})`, 
                 transition: 'transform 0.15s ease-out', 
                 transformOrigin: 'top left' 
               }} 
               className="object-contain" 
             />
          </div>
        </div>
      )}
    </>
  );
};

export default HelpBook;
