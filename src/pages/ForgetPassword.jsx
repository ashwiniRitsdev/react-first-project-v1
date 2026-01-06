// import React, { useState } from 'react';
// import LoginPages from './LoginPages';


// const ForgetPassword = () => {
//          const [showLogin, setShowLogin] = useState(false);
//          const[email,setemail]=useState('')


//   if (showLogin) {
//     return <LoginPages />;

//   }
//   const handleGetotp=()=>{
//      console.log('Button clicked');
//   console.log('Email:', email);
//   }
//   return (
//           <div className="min-h-screen flex items-center justify-center">
//         <div className="hidden md:flex w-1/2 justify-center">
//           <img
//             src="unnamed.webp"
//             alt="business"
//             className="rounded-lg max-h-[400px] object-cover"
//           />
//         </div>
//         <div className="w-full md:w-4/5 flex flex-col items-end gap-4 mt-10">
//       <h1 className=' text-black text-3xl  text-end font-bold'>
//         Forgot Password? ✉️
//       </h1>
//       <p className='text-black text-lg text-end py-3'>
//         Enter your email to receive a one-time password (OTP)
//       </p>
//       <p className='text-black text-lg font-bold  md:w-1/2 w-full py-1'>
//         Email Address
//       </p>
//       <input
//       type='email'
//       placeholder='enter your email'
//        value={email}                    
//         onChange={(e) => setemail(e.target.value)}
//       className=' px-36 py-2 border border-gray-300 rounded-lg mb-4 text-center placeholder-right '
//       />
//           <div className="flex gap-4 mt-6">
//             <button
//               className="bg-blue-700 px-52 py-2 rounded-lg text-white font-semibold"
//               onClick={handleGetotp}
//             >
//               Get otp
//             </button>
//             </div>
//           <div className="flex gap-4 mt-6 text-center">
//             <button
//               className="bg-white text-xl px-20 py-5 font-bold rounded-lg text-blue-600"
//               onClick={() => setShowLogin(true)}
//             >
//               Back to login
//             </button>
//             </div>
//       <p className='text-sm text-gray-300 py-4'>
//         © 2025 RevAppayya IT Services Pvt. Ltd. All rights reserved.
//       </p>
//     </div>
//     </div>
//   )
// }

// export default ForgetPassword

import React from 'react'

const ForgetPassword = () => {
  return (
      <div className="min-h-screen relative">

      <h1 className="absolute top-4 left-4 text-lg font-semibold">
        Nicol Rider Editor
      </h1>
      <h1 className="absolute top-4 right-4 text-lg font-semibold">
        Resume/Projects/Contact
      </h1>
      <div className="min-h-screen flex items-center justify-center px-4">
     <div className="flex flex-col md:flex-row gap-2 max-w-5xl w-full items-center justify-center">
        <img
        src='src/img-4.webp'
        alt='home'
          className='h-64 object-cover rounded-lg'
        />
      <div className='flex flex-col text-left'>
      <h1 className='text-4xl font-bold py-4'>
           Hello 👋
      </h1>
      <h2 className='text-2xl font-bold py-4'>
        A Bit about me
      </h2>
      <p className='text-lg text-blue-400 py-4'>
        i'm a paragraph click here 10 add your own text<br/>
        and  i'm a great place for you to tell a story<br/>
        and let your user know a little more about you
      </p>
      <div className='flex flex-row items-center gap-1'>
       <button className="w-20 h-20 bg-yellow-500 rounded-full border border-black flex items-center justify-center font-medium">
        Resume
      </button>
        <button className="w-20 h-20 bg-red-500 rounded-full border border-black flex items-center justify-center font-medium">
        Projects
      </button>
        <button className="w-20 h-20 bg-blue-400 rounded-full border border-black flex items-center justify-center font-medium">
       contact
      </button>
      </div>
    </div>
    </div>
    </div>
    </div>
  )
}

export default ForgetPassword

