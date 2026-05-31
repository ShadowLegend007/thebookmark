import React from "react";
import SideBar from "../context/SideBar";
import BodyBackground from "../context/BodyBackground";
import Discover from "./Discover";
import { Route, Routes, useLocation } from "react-router-dom";
import Account from "./Account";
import Category from "./Category";
import Developers from "./Developers";
import Download from "./Download";
import Favorite from "./Favorite";
import Help from "./Help";
import Library from "./Library";
import ErrorPage from "./ErrorPage";
import Book from "./Book";
import MyBook from "../components/MyBook";
import Note from "./Note";
import MyNote from "../components/MyNote";

const Home = () => {
  const location = useLocation();
  return (
    <div className="w-full max-w-[1440px] h-full z-10 relative flex bg-[#FFFFFF] rounded-4xl shadow-[0px_0px_20px_0px_#D5D5D7] overflow-hidden">
      <SideBar />
      {/* On mobile: full width (sidebar is absolutely positioned overlay) */}
      {/* On desktop: flex-1 to share space with sidebar */}
      <div className="flex-1 min-w-0 h-full relative flex flex-col overflow-hidden pb-14 lg:pb-0">
        <BodyBackground />
        <div className="flex-1 h-full relative z-10 overflow-hidden">
          <Routes key={location.pathname} location={location}>
          <Route path="/" element={<Discover />} />
          <Route path="/account" element={<Account />} />
          <Route path="/category" element={<Category />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/download" element={<Download />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/help" element={<Help />} />
          <Route path="/library" element={<Library />} />
          <Route path="/book" element={<Book />} />
          <Route path="/read-book" element={<MyBook />} />
          <Route path="/note" element={<Note />} />
          <Route path="/read-note" element={<MyNote />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
        </div>
      </div>
    </div>
  );
};

export default Home;
