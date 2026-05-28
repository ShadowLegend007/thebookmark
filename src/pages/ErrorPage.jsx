import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

const ErrorPage = () => {
  const navigate = useNavigate();
  return (
    <div className="fixed w-screen h-screen top-0 left-0 bg-[#F0EFE9] flex flex-col justify-center items-center gap-6 z-100 animate-fade-in-up">
      <div className="text-[#FF7556] text-9xl drop-shadow-lg">
        <FontAwesomeIcon icon={faTriangleExclamation} />
      </div>
      <h1 className="cabin text-9xl text-[#2c2c2c] font-bold">404</h1>
      <p className="nunito text-2xl text-[#555] font-medium text-center px-4">
        Oops! The page you are looking for does not exist.
      </p>
      <button
        onClick={() => navigate("/")}
        className="nunito mt-4 px-8 py-3 bg-[#FF7556] text-white rounded-full text-xl font-bold hover:bg-[#ff6b4a] transition-all shadow-md hover:shadow-lg cursor-pointer"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default ErrorPage;