// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import RegisterPages from './RegisterPages';



// const LoginPages = () => {
//   const [showRegisterPage, setShowRegisterPage] = useState(false);
//   const [email, setemail] = useState("emilys");
//   const [password, setpassword] = useState("emilyspass");
//   const [username, setUsername] = useState("emilys");
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   if (showRegisterPage) {
//     return <RegisterPages />;
//        }
//   const handleSignIn = () => {
//   console.log('Button clicked');
//   console.log('Email:', email);
//   console.log('Password:', password);
// };

//   const handleLogin = async () => {
//     setError("");
//  try {
//       const response = await fetch("https://dummyjson.com/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//        body: JSON.stringify({
//           username: username,
//           password: password,
//         }),
//       });

//       if (!response.ok) {
//          throw new Error("Invalid credentials");
//       }

//       const data = await response.json();

//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data));

//       navigate("/home");
//     } catch (err) {
//       setError("Login failed. Please check credentials.");
//     }
//   }
//   return (
  
//         <div className="min-h-screen flex items-center justify-center">
//         <div className="hidden md:flex w-1/2 justify-center">
//           <img
//             src="unnamed.webp"
//             alt="business"
//             className="rounded-lg max-h-[400px] object-cover"
//           />
//         </div>
//         <div className="md:w-1/2 flex justify-center">
//         <div className="w-full max-w-md">
//           <h1 className="text-black font-bold text-3xl text-center">
//             Welcome Back 👋
//           </h1>

//           <p className="text-lg text-black text-center mb-8">
//             Sign in to your billing dashboard
//           </p>
//             <div className="flex gap-2 mb-6">
//             <button className="flex-1 px-6 py-3 rounded-lg text-white bg-blue-600">
//               Login
//             </button>
//             <button
//               className="flex-1 bg-gray-300 py-3 text-black rounded-lg"
//               onClick={() => setShowRegisterPage(true)}
//             >
//               Signup
//             </button>
//           </div>
//         <p className='text-lg text-black '>
//           Email address
//         </p>
//          <input
//         type='email'
//         placeholder='your email'
//         value={email}
//             onChange={(e) => setemail(e.target.value)}
//         className= 'px-32 py-3 border border-gray-300 rounded-lg mb-4'
//         />
//         <p className='text-lg text-black'>
//           Password
//         </p>
//           <input
//         type='password'
//         placeholder='your password'
//             value={password}
//             onChange={(e) => setpassword(e.target.value)}
//         className= 'px-32 py-3 border border-gray-300 rounded-lg mb-4'
//         />
//         <p className='text-sm text-gray-300 py-3'>
//           Must include uppercase, lowercase, number & symbol.
//         </p>
//         <button
//        className="bg-blue-800 px-32 py-3 rounded-lg text-white font-semibold gap"
//        onClick={handleLogin}
// >
//          Login
//      </button>
//       <button
//        className="bg-blue-800 px-32 py-3 rounded-lg text-white font-semibold"
//        onClick={handleSignIn}
// >
//          sign In
//      </button>
//         <div className="flex flex-col items-start text-center justify-center gap-2">
//         <p className='text-base text-black py-3'>
//           Don’t have an account? Create one
//         </p>
//        <button
//               className="bg-white px-6 py-3 rounded-lg text-blue-600 font-semibold"
//               onClick={() => setShowRegisterPage(true)}
//             >
//               forget password?
//             </button>
//        <p className='text-sm text-black'>
//         © 2025 RevAppayya IT Services Pvt. Ltd. All rights reserve
//        </p>
//        </div>
//         </div>
//     </div>
//     </div>

    
    
//   );
// };

// export default LoginPages

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginPages = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

    useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate(); 
    }
  }, [navigate]);


  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await response.json();

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      setLoading(false);
      navigate("/home");

    } catch (err) {
      setLoading(false);
      setError("Login failed. Please check your credentials.");
    }
  };

  return (
 <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow w-full max-w-md border border-black">
        <h1 className="text-4xl font-bold mb-6 text-center">Login</h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-4"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-4"
        />
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex justify-center items-center"
        >
          {loading ? (
            <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5 mr-2"></span>
          ) : null}
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
};

export default LoginPages;


