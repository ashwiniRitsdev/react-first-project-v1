// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// const HomePage = () => {
//   const navigate = useNavigate();

//   const [items, setItems] = useState(() => {
    
//     const savedData = localStorage.getItem("my_items_array");
//     if (savedData) {
//       try {
//         return JSON.parse(savedData);
//       } catch (error) {
//         console.error("Error parsing saved todos:", error);
//       }
//     }
//     return [];
//   });

//   const [input, setInput] = useState("");

//   useEffect(() => {
//     localStorage.setItem("my_items_array", JSON.stringify(items));
//   }, [items]);


//   const addItem = () => {
//     if (!input.trim()) return;
//     setItems([
//       ...items,
//       { id: Date.now(), text: input.trim(), completed: false },
//     ]);
//     setInput("");
//   };

//   const toggleComplete = (id) => {
//     setItems(
//       items.map((item) =>
//         item.id === id ? { ...item, completed: !item.completed } : item
//       )
//     );
//   };

  
//   const deleteItem = (id) => {
//     setItems(items.filter((item) => item.id !== id));
//   };

//   return (
//    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700 flex items-center justify-center p-6">
//       <div className="bg-white/90 backdrop-blur-lg w-full max-w-md p-6 rounded-2xl shadow-2xl">
//         <div className="mb-6">
//          <h1 className="text-3xl font-bold text-gray-800">
//             My Todo App
//          </h1>
//        <p className="text-sm text-gray-500">
//            Organize your daily tasks
//           </p>
//         </div>
// <div className="flex items-center gap-3 mb-5">
//   <input
//     type="text"
//     value={input}
//     onChange={(e) => setInput(e.target.value)}
//     placeholder="Add a new task..."
//     className="flex-1 px-4 py-3 rounded-xl border border-gray-300 
//     focus:outline-none focus:ring-2 focus:ring-blue-500 
//     transition placeholder-gray-400"
//   />

//   <button
//       onClick={addItem}
//         className="bg-blue-600 hover:bg-blue-700 
//          text-white font-semibold px-5 py-3 rounded-xl 
//           transition transform hover:scale-105 active:scale-95"
//   >
//     Add
//   </button>
// </div>

//        <button
//   onClick={() => navigate("/create")}
//   className="w-full mb-5 py-3 rounded-xl 
//            bg-gradient-to-r from-red-500 to-pink-500 
//              text-white font-semibold 
//            hover:from-red-600 hover:to-pink-600 
//           transition transform hover:scale-[1.02] active:scale-95"
// >
//           Add / Edit Todo
// </button>

//         {items.length === 0 ? (
//           <p>No todos yet!</p>
//         ) : (
//           <ul>
//             {items.map((item) => (
//               <li
//                 key={item.id}
//                 className={`flex justify-between items-center mb-2 ${
//                   item.completed ? "line-through text-gray-400" : "text-blue-700"
//                 }`}
//               >
//                 <span
//                   onClick={() => toggleComplete(item.id)}
//                   className="cursor-pointer"
//                 >
//                   {item.text}
//                 </span>
//                 <div>
//                   <button
//                     onClick={() => navigate("/create", { state: item })}
//                     className="text-black mr-2"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => deleteItem(item.id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         )}
//       </div>
//     </div>
//   );
// };

// export default HomePage;

import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate= useNavigate();
  
  const handlelogout=()=>{
    navigate("/login")
  }
   

  return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-700">
      <h1 className="text-3xl font-bold mb-4 ">Welcome🙏 </h1>
       <h2 className="text-3xl font-bold mb-4">{user?.firstName} {user?.lastName}!</h2> 
       <p className="text-1xl font-extrabold">id: {user?.id}</p>
      <p className="text-1xl font-extrabold">Username: {user?.username}</p>
      <p className="text-1xl font-extrabold">Email: {user?.email}</p>
      <p className="text-1xl font-extrabold">gender: {user?.gender}</p>
      <div className="py-4">
        <button
        onClick={handlelogout}
        className="bg-red-500 border rounded-lg px-6 py-3 gap-5"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default HomePage;

