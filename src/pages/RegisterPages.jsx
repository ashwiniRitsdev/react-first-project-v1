import React, { useState } from 'react'
import ForgetPassword from './ForgetPassword';

const RegisterPages = () => {
    const[ShowForgetPassword, setShowForgetPassword]=useState(false);

    if(ShowForgetPassword){
        return<ForgetPassword />;
    }
  return (
   <div className="max-w-md mx-auto rounded-lg border border-black bg-blue-700 p-6">
        <h1 className='text-white bg-black text-center font-bold text-3xl px-2 py-3'>
            Create an Account
        </h1>
        <p className='text-lg text-black text-center px-4 py-5'>
              Sign up to get started
        </p>
           <div className="flex items-center gap-4 mb-4">
             <label className="w-32 text-black text-lg">Name</label>
        <input
        text='name'
        placeholder='enter your name'
        className='text-lg rounded px-4 py-3  text-black border border-black flex flex-col'
        />
         </div> 
            <div className="flex items-center gap-4 mb-4">
             <label className="w-32 text-black text-lg">phonenumber</label>
          <input
        text='phonenumber'
        placeholder='enter your phonenumber'
        className='text-lg rounded px-4 py-3 text-black border border-black flex flex-col '
        />
        </div>
            <div className="flex items-center gap-4 mb-4">
             <label className="w-32 text-black text-lg">companyName</label>
          <input
        text='company name'
        placeholder='enter your name'
        className='text-lg rounded px-4 py-3 text-black border border-black flex flex-col'
        />
        </div>
             <div className="flex gap-4 mt-6 items-center justify-center">
            <button
              className="bg-red-700 px-6 py-3 rounded-lg text-white font-semibold text-center justify-center"
              onClick={() => setShowForgetPassword(true)}
            >
              Register
            </button>
             </div>
    </div>
  )
}

export default RegisterPages
