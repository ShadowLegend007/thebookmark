import React, { useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faFileCode,
  faAddressCard,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import { 
  faGithub, 
  faLinkedin, 
  faInstagram, 
  faTwitter, 
  faFacebook 
} from "@fortawesome/free-brands-svg-icons";
import { useFlipBookLayout } from "../hooks/useFlipBookLayout";

const Developers = [{
    id:1,
    heading:"Founder",
    name: "Rajdeep Pal",
    image:"https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop",
    description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum repudiandae nulla unde, quam at, repellat nostrum consequuntur quasi, quod magni laudantium officia placeat. Quis maxime eius quo, similique molestias aut.",
    github:"https://github.com/rajdeeppal123",
    linkedin:"https://www.linkedin.com/in/rajdeep-pal-123456789/",
    instagram:"https://www.instagram.com/rajdeeppal123/",
    twitter:"https://twitter.com/rajdeeppal123",
    facebook:"https://www.facebook.com/rajdeeppal123",
},{
    id:2,
    heading:"Co-Founder",
    name: "Subhadeep Mondal",
    image:"https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop",
    description:"Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum repudiandae nulla unde, quam at, repellat nostrum consequuntur quasi, quod magni laudantium officia placeat. Quis maxime eius quo, similique molestias aut.",
    github:"https://github.com/rajdeeppal123",
    linkedin:"https://www.linkedin.com/in/rajdeep-pal-123456789/",
    instagram:"https://www.instagram.com/rajdeeppal123/",
    twitter:"https://twitter.com/rajdeeppal123",
    facebook:"https://www.facebook.com/rajdeeppal123",
}];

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

const DeveloperBook = ({ data }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    github: "",
    linkedin: "",
    projectlink: "",
    description: "",
  });

  const TOTAL_PAGES = 2 + Developers.length + 4;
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
  
  const BookCoverColor = ["#0f766e", "#b91c1c"];
  const bgColor = data?.id ? BookCoverColor[(data.id - 1) % BookCoverColor.length] : BookCoverColor[0];

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent("Join as a Developer Request: " + formData.name);
    const bodyText = `New Developer Application:\n\nName: ${formData.name}\nEmail: ${formData.email}\nMobile: ${formData.mobile}\n\nGitHub: ${formData.github}\nLinkedIn: ${formData.linkedin}\nProject: ${formData.projectlink}\n\nWhy join:\n${formData.description}`;
    window.location.href = `mailto:rajdeeppalofficial@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  return (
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
              <p className="bg-[#fbbf24] px-3 py-1 rounded-full w-fit text-[10px] md:text-xs font-extrabold text-gray-900 shadow-sm border border-yellow-500/50">
                ★ Team
              </p>
            </div>
            
            <div className="flex-1 flex flex-col justify-center items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex justify-center items-center mb-6 shadow-inner backdrop-blur-sm border border-white/30">
                <FontAwesomeIcon icon={faFileCode} className="text-3xl md:text-4xl text-white drop-shadow-md" />
              </div>
              
              <h2 className="text-white text-[22px] sm:text-[32px] md:text-[36px] font-extrabold rotate-30 text-center playwrite leading-tight drop-shadow-lg tracking-wide uppercase">
                Developers <br/> Book
              </h2>
            </div>
          </div>
        </Page>

        {/* PAGE 2: INSIDE COVER (TEAM INDEX) */}
        <Page cornerStyle={isSinglePageLayout ? "single" : "left"} className="bg-zinc-50 border-r border-zinc-200">
          <div className="flex flex-col h-full w-full min-w-0 text-zinc-900 pt-3 sm:pt-5 pb-4 sm:pb-8 px-2 sm:px-4 bg-zinc-50/50">
            <div className="flex items-center justify-center pb-4 border-b-2 border-zinc-200 shrink-0">
              <h2 className="text-[20px] md:text-[24px] font-extrabold tracking-widest text-zinc-800 uppercase">
                Team Profiles
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 pt-4 pr-2">
              {Developers.map((item, index) => (
                <div key={item.id} className="flex justify-between items-end group cursor-pointer hover:bg-zinc-200 p-2 -mx-2 rounded-lg transition-colors" onClick={() => bookRef.current.pageFlip().turnToPage(index + 2)}>
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className="text-zinc-400 font-bold text-sm leading-none">{index + 1}.</span>
                    <h3 className="font-bold text-sm md:text-base truncate text-zinc-700 group-hover:text-zinc-900 leading-none">{item.name}</h3>
                  </div>
                  <div className="flex-1 border-b-[2px] border-dotted border-zinc-300 mx-3 mb-1"></div>
                  <span className="text-xs font-extrabold text-zinc-500 leading-none">p.{index + 1}</span>
                </div>
              ))}
            </div>
            
            <div className="absolute bottom-4 left-0 w-full text-center">
              <span className="text-[9px] text-zinc-400 font-extrabold tracking-widest uppercase mx-auto">Table of Contents</span>
            </div>
          </div>
        </Page>

        {/* PAGES 3+: PROFILES */}
        {Developers.map((dev, index) => (
          <Page key={dev.id} cornerStyle={isSinglePageLayout ? "single" : index % 2 === 0 ? "left" : "right"} className="bg-white">
            <div className="flex flex-col h-full w-full min-w-0 text-zinc-800 pt-3 sm:pt-5 pb-4 sm:pb-8 px-2 sm:px-4">
              <div className="flex justify-between items-end pb-2 sm:pb-3 border-b-2 border-zinc-200 shrink-0 mb-2 sm:mb-4 gap-2">
                <h2 className="text-[14px] sm:text-[18px] md:text-[22px] font-extrabold text-blue-700 truncate leading-none uppercase tracking-wide min-w-0">
                  {dev.heading}
                </h2>
                <span className="text-[10px] font-extrabold text-zinc-400 whitespace-nowrap leading-none uppercase">
                  p.{index + 1}
                </span>
              </div>
              
              <div className="flex-1 min-h-0 overflow-y-auto pr-1 sm:pr-2 text-[11px] sm:text-[12px] md:text-[14px] leading-relaxed text-zinc-700 font-medium">
                <div className="flex flex-col items-center mb-3 sm:mb-4">
                  <img src={dev.image} alt={dev.name} className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full shadow-lg object-cover border-4 border-white ring-2 ring-zinc-200" />
                  <h3 className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl font-bold text-zinc-800 text-center px-1">{dev.name}</h3>
                  
                  <div className="flex gap-3 sm:gap-4 mt-2 sm:mt-3 mb-2">
                     {dev.github && <a href={dev.github} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-black transition-colors"><FontAwesomeIcon icon={faGithub} className="text-lg sm:text-xl md:text-2xl" /></a>}
                     {dev.linkedin && <a href={dev.linkedin} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-blue-700 transition-colors"><FontAwesomeIcon icon={faLinkedin} className="text-lg sm:text-xl md:text-2xl" /></a>}
                     {dev.twitter && <a href={dev.twitter} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-blue-400 transition-colors"><FontAwesomeIcon icon={faTwitter} className="text-lg sm:text-xl md:text-2xl" /></a>}
                     {dev.instagram && <a href={dev.instagram} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-pink-600 transition-colors"><FontAwesomeIcon icon={faInstagram} className="text-lg sm:text-xl md:text-2xl" /></a>}
                     {dev.facebook && <a href={dev.facebook} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-blue-600 transition-colors"><FontAwesomeIcon icon={faFacebook} className="text-lg sm:text-xl md:text-2xl" /></a>}
                  </div>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <p className="text-justify">{dev.description}</p>
                </div>
              </div>
            </div>
          </Page>
        ))}

        {/* FINAL PAGE: JOIN FORM */}
        <Page cornerStyle={isSinglePageLayout ? "single" : "right"} className="bg-white">
          <div className="flex flex-col h-full w-full min-w-0 text-zinc-800 p-2 sm:p-4 pt-3 sm:pt-4 pb-4 sm:pb-8 overflow-y-auto">
            <div className="flex items-center gap-2 mb-3 sm:mb-4 shrink-0 border-b-2 border-zinc-200 pb-2 min-w-0">
              <FontAwesomeIcon icon={faAddressCard} className="text-lg sm:text-xl text-blue-600 shrink-0" />
              <h2 className="text-sm sm:text-lg md:text-xl font-extrabold uppercase tracking-wide text-zinc-800 truncate">
                Join The Team
              </h2>
            </div>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:gap-2.5 text-[10px] md:text-[12px] font-semibold pb-4 w-full min-w-0">
              <div className="flex flex-col min-w-0">
                <label className="text-zinc-500 mb-0.5 uppercase tracking-wide font-bold">Full Name</label>
                <input required name="name" value={formData.name} onChange={handleFormChange} className="w-full min-w-0 box-border border border-zinc-300 rounded-md px-2 py-1.5 focus:outline-blue-500 focus:ring-1 focus:border-transparent transition-all shadow-sm bg-zinc-50" placeholder="John Doe" />
              </div>
              
              <div className="flex flex-col min-w-0">
                <label className="text-zinc-500 mb-0.5 uppercase tracking-wide font-bold">Email</label>
                <input required type="email" name="email" value={formData.email} onChange={handleFormChange} className="w-full min-w-0 box-border border border-zinc-300 rounded-md px-2 py-1.5 focus:outline-blue-500 focus:ring-1 transition-all shadow-sm bg-zinc-50" placeholder="mail@example.com" />
              </div>

              <div className="flex flex-col min-w-0">
                <label className="text-zinc-500 mb-0.5 uppercase tracking-wide font-bold">GitHub / LinkedIn</label>
                <input required name="github" value={formData.github} onChange={handleFormChange} className="w-full min-w-0 box-border border border-zinc-300 rounded-md px-2 py-1.5 focus:outline-blue-500 focus:ring-1 transition-all shadow-sm bg-zinc-50" placeholder="URL" />
              </div>
              
              <div className="flex flex-col min-w-0">
                <label className="text-zinc-500 mb-0.5 uppercase tracking-wide font-bold">Why join us?</label>
                <textarea required name="description" value={formData.description} onChange={handleFormChange} className="w-full min-w-0 box-border border border-zinc-300 rounded-md px-2 py-1.5 focus:outline-blue-500 focus:ring-1 transition-all shadow-sm bg-zinc-50 min-h-[50px] sm:min-h-[60px] resize-none" placeholder="Motivation..." />
              </div>
              
              <button type="submit" className="mt-1 w-full text-white bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all rounded-lg py-2 flex justify-center items-center gap-2 font-bold shadow-md cursor-pointer text-[11px] md:text-xs">
                 <FontAwesomeIcon icon={faPaperPlane} /> Send Mail
              </button>
            </form>
          </div>
        </Page>
        
        {/* EXTRA PAGE 1 */}
        <Page cornerStyle={isSinglePageLayout ? "single" : "left"} className="bg-zinc-100 flex justify-center items-center">
            <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Almost There</p>
        </Page>

        {/* EXTRA PAGE 2 (Back Cover Inside) */}
        <Page cornerStyle={isSinglePageLayout ? "single" : "right"} className="bg-zinc-100 flex justify-center items-center">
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
             <FontAwesomeIcon icon={faFileCode} className="text-6xl text-white/50 group-hover:text-white transition-colors" />
             <p className="text-white mt-4 font-bold tracking-widest uppercase text-xs">Click to Close</p>
           </div>
        </Page>

          </HTMLFlipBook>
        </div>
      )}
    </div>
  );
};

export default DeveloperBook;