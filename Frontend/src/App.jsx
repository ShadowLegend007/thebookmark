import React from "react";
import Home from "./pages/Home";
import BodyBottomStrip from "./context/BodyBottomStrip";
import BodyTopStrip from "./context/BodyTopStrip";
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center overflow-hidden bg-[#F0EFE9] p-1 sm:p-2 md:p-4 lg:p-6 xl:p-8">
      <BrowserRouter>
        <Home />
      </BrowserRouter>
      <BodyTopStrip /> 
      <BodyBottomStrip />
    </div>
  );
};

export default App;
