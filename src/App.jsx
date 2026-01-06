import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
// import LoginPages from "./pages/LoginPages";
// import HomePage from "./pages/HomePage";
import EmployeeDashboard from "./Components/EmployeeDashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<EmployeeDashboard />} />
        {/* <Route path="/login" element={<LoginPages />} /> */}
        {/* <Route path="/home" element={<HomePage />} /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;



// import React from 'react'
// import ParentComponent from './Components/ParentComponent'
// import { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'

// const App = () => {
 
//   const dispatch = useDispatch();
//   const { count } = useSelector((state)=> state.Counter);

//   console.log("getting the count value from redux store", count);

//   return (
//     <div>
//        <h1>this is the count value:{count}</h1>
//       <ParentComponent />
//     </div>
//   )
// }

// export default App

// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { increment, decrement } from "./redux/CounterSlice";
// import { fetchTodoByNumber } from "./redux/todoThunk";

// const App = () => {
//   const dispatch = useDispatch();

//   const {
//     count,
//     todoData,
//     todoDataLoading,
//     todoDataError,
//   } = useSelector((state) => state.counter);

//   return (
//     <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
//       <div className="bg-white w-96 rounded-2xl shadow-xl p-6 space-y-6">       
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">
//             Redux Counter
//           </h1>
//            <div className="text-4xl font-bold text-red-400 mb-4">
//             {count}
//           </div> 
//           <div className="flex gap-4">
//             <button
//               onClick={() => dispatch(decrement())}
//               className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
//             >
//               −
//             </button>
//             <button
//               onClick={() => dispatch(increment())}
//               className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
//             >
//               +
//             </button>
//           </div>
//         </div>

       
//         <div>
//           <h2 className="text-xl font-semibold text-gray-700 mb-3">
//             Fetch Todo
//           </h2>

//           <button
//             onClick={() => dispatch(fetchTodoByNumber(count))}
//             className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 mb-3"
//           >
//             Get Todo by Count
//           </button>

//           {todoDataLoading && (
//             <p className="text-center text-gray-500">Loading...</p>
//           )}

//           {todoDataError && (
//             <p className="text-center text-red-500">{todoDataError}</p>
//           )}

//           {todoData && (
//             <div className="bg-gray-100 p-3 rounded-lg">
//               <p><strong>ID:</strong> {todoData.id}</p>
//               <p><strong>Title:</strong> {todoData.title}</p>
//               <p>
//                 <strong>Status:</strong>{" "}
//                 {todoData.completed ? "✅ Done" : "❌ Not Done"}
//               </p>
//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default App;
