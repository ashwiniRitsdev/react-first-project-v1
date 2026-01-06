// import React, { useState, useEffect } from 'react';

// const ContactUs = () => {
//   const savedData = localStorage.getItem("my_Items_array");
//   let initialItems = [];
//   try {
//     initialItems = savedData ? JSON.parse(savedData) : [];
//   } catch (error) {
//     initialItems = [];
//   }

//   const [items, setItems] = useState(initialItems);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   useEffect(() => {
//     localStorage.setItem("my_Items_array", JSON.stringify(items));
//   }, [items]);

//   const handleSubmit = () => {
//     if (!name || !email || !password) return alert("Please fill all fields");
//     const newItem = { name, email, password };
//     setItems([...items, newItem]);
//     setName("");
//     setEmail("");
//     setPassword("");
//   };

//   return (
//     <div className='max-auto px-6 py-7 flex justify-center'>
//       <div className='border-2 border-green-700 max-w-md bg-white p-6 rounded text-center'>
//         <p className='text-2xl text-center text-blue-600 mb-2'>
//           Hey! I'd love to hear from you.
//         </p>
//         <p className='text-lg text-black'>
//           Fill the below details
//         </p>

//         <div className='flex items-center gap-4 mb-4'>
//           <label className='text-2xl text-black'>Name</label>
//           <input
//             type='text'
//             placeholder='Your name'
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className='w-full p-3 border border-gray-300 rounded-lg mb-4'
//           />
//         </div>

//         <div className='flex items-center gap-4 mb-4'>
//           <label className='text-2xl text-black'>Email</label>
//           <input
//             type='email'
//             placeholder='Your email'
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className='w-full p-3 border border-gray-300 rounded-lg mb-4'
//           />
//         </div>

//         <div className='flex items-center gap-4 mb-4'>
//           <label className='text-2xl text-black'>Password</label>
//           <input
//             type='password'
//             placeholder='Your password'
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className='w-full p-3 border border-gray-300 rounded-lg mb-4'
//           />
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="w-full text-white rounded-lg bg-blue-700 px-3 py-3 text-lg hover:bg-blue-800 transition mb-2"
//         >
//           Submit
//         </button>

//         <button
//           onClick={() => alert("Forgot password")}
//           className="w-full text-white rounded-lg bg-blue-700 px-3 py-3 text-lg hover:bg-blue-800 transition"
//         >
//           Forgot Password
//         </button>

//         {/* Display saved entries */}
//         {items.length > 0 && (
//           <div className="mt-6 text-left">
//             <h2 className="text-xl font-bold mb-2">Saved Entries:</h2>
//             <ul className="list-disc pl-5">
//               {items.map((item, index) => (
//                 <li key={index} className="mb-2">
//                   Name: {item.name}, Email: {item.email}, Password: {item.password}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default ContactUs;

import React from 'react'

const ContactUs = () => {
  return (
       <div className="min-h-screen relative">

      <h1 className="absolute top-4 left-4 text-lg font-semibold ">
        Nicol Rider Editor
      </h1>
      <h1 className="absolute top-4 right-4 text-lg font-semibold">
        Resume/Projects/Contact
      </h1>
       <div className="flex flex-col w-full gap-6 p-6 justify-center items-center">

        <div className="flex flex-col md:flex-row w-full gap-6">
        <div className="w-full md:w-1/2 flex flex-col justify-center">
      <h1 className='text-3xl font-bold text-black py-4'>
        Projects
      </h1>
      <h2 className='text-2xl font-bold text-black py-3'>
        project Name 01
      </h2>
      <p className='items-center justify-center'>
        Strong support from top management is a key success factor.<br/> When management invests in RITS, , and encourages employees to use the system,<br/> implementation becomes successful. Management involvement ensures proper planning.
      </p>
       </div>
         <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
        src='src/book-6957870_1280.jpg '
        alt='book'
        className='h-48 object-cover rounded-lg py-4 px-3'
        />
      </div>
      </div>
         <div className="flex flex-col md:flex-row w-full gap-6">
        <div className="w-full md:w-1/2 flex flex-col justify-center py-3">
        <h1 className='text-2xl font-bold text-black py-3'>
          project Name 02
        </h1>
        <p className='items-center justify-center'>
           Strong support from top management is a key success factor.<br/> 
           When management invests in RITS, , and encourages employees to use the system,<br/> 
           implementation becomes successful. Management involvement ensures proper planning.
        </p>
      </div>
        <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
        src='src/book-6957870_1280.jpg'
        alt='book'
        className='h-48 object-cover rounded-lg py-4 px-3'
        />
      </div>
      </div>
      </div>
      </div>
   
  )
}

export default ContactUs

