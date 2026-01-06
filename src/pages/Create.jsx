import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [text, setText] = useState("");
  const [editid, setEditid] = useState(null);

  const [darkmode, setdarkmode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});

  useEffect(() => {
    if (location.state) {
      setText(location.state.text);
      setEditid(location.state.id);
    }
  }, [location.state]);

  const handleSubmit = () => {
    if (!text.trim()) return;

    const stored = JSON.parse(localStorage.getItem("my_items_array") || "[]");
    let updated;
    if (editid) {
      updated = stored.map((item) =>
        item.id === editid ? { ...item, text } : item
      );
    } else {
      updated = [...stored, { id: Date.now(), text, completed: false }];
    }

    localStorage.setItem("my_items_array", JSON.stringify(updated));
    navigate("/homepage");
  };

  const handleGoHome = () => navigate("/homepage");
  const handleGoLanding = () => navigate("/");

  return (
<div className="min-h-screen flex items-center justify-center 
bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700 
dark:from-gray-900 dark:via-gray-800 dark:to-black p-6">
      <div className="relative bg-white/90 dark:bg-gray-800 w-full max-w-sm p-6 rounded-2xl shadow-2xl backdrop-blur-lg">
        <h1 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6">
          {editid ? "Edit Todo" : "Create Todo"}
        </h1>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter Todo"
          className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none 
          focus:ring-2 focus:ring-blue-500 mb-5 transition placeholder-gray-400 dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />

        {/* Buttons */}
        <button
          onClick={handleGoHome}
          className="w-full mb-3 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 
          text-white font-semibold hover:from-blue-700 hover:to-blue-600 transition transform hover:scale-[1.02] active:scale-95"
        >
          {editid ? "Update & Go Home" : "Add & Go Home"}
        </button>

        <button
          onClick={handleGoLanding}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-400 
          text-white font-semibold hover:from-green-600 hover:to-green-500 transition transform hover:scale-[1.02] active:scale-95"
        >
          {editid ? "Update & Go Landing" : "Add & Go Landing"}
        </button>

      </div>
    </div>
  );
};

export default Create;
