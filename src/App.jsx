import React from "react";
import Home from "./pages/Home";
import BodyBottomStrip from "./context/BodyBottomStrip";
import BodyTopStrip from "./context/BodyTopStrip";
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <div className="h-screen w-screen flex justify-center items-center overflow-hidden bg-[#F0EFE9] p-4 sm:p-8 md:p-16 xl:p-19">
      <BrowserRouter>
        <Home />
      </BrowserRouter>
      <BodyTopStrip /> 
      <BodyBottomStrip />
    </div>
  );
};

export default App;
