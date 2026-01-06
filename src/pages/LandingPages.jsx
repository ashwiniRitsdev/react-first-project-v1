import React from "react";
import { useNavigate } from "react-router-dom";

const LandingPages = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center 
bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700">
    <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 text-center drop-shadow-lg">
       Welcome to Todo App
       </h1>
    <p className="text-lg md:text-xl text-white mb-6 text-center">
       Manage your daily tasks easily using this simple app
       </p>

     <ul className="text-white mb-8 space-y-3 text-lg md:text-xl">
  <li className="flex items-center gap-2">
    <span className="text-green-400 text-xl">✔</span> Add & delete tasks
  </li>
  <li className="flex items-center gap-2">
    <span className="text-green-400 text-xl">✔</span> Stay organized
  </li>
  <li className="flex items-center gap-2">
    <span className="text-green-400 text-xl">✔</span> Simple & fast
  </li>
   </ul>
      <button
      onClick={() => navigate("/homepage")}
       className="bg-red-500 hover:bg-red-600 text-white font-semibold 
        px-6 py-3 rounded-xl transition duration-300 transform hover:scale-105"
>
       Get Started
      </button>

    </div>
  );
};

export default LandingPages;
