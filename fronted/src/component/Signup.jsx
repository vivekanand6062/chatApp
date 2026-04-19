import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import toast from "react-hot-toast"
import { FiUser, FiLock } from "react-icons/fi";

const Signup = () => {
  
  const [user, setUser] = useState({
    FullName: "",
    username: "",
    password: "",
    confirmPassword: ""
  });

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`http://localhost:8080/api/v1/user/register`, user, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      });
      if (res.data.success) {
        navigate("/login")
        toast.success(res.data.message)
      }

    }
    catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Bad Request");
    }

    setUser({
      FullName: "",
      username: "",
      password: "",
      confirmPassword: ""
    })
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      <div className="relative w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 z-10 mx-4 mt-8 mb-8">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-sans tracking-tight mb-2">Create Account</h1>
          <p className="text-white/60 text-sm">Join us and start conversing.</p>
        </div>

        <form className="space-y-5" onSubmit={onSubmitHandler}>
          
          {/* Full Name */}
          <div className="relative">
            <label className="text-white/80 text-xs font-semibold uppercase tracking-wider ml-1 mb-1 block">Full Name</label>
            <div className="relative">
              <input 
                value={user.FullName}
                onChange={(e) => setUser({ ...user, FullName: e.target.value })}
                className="w-full h-12 px-4 bg-white/5 border border-white/10 focus:border-blue-500/50 focus:bg-white/10 text-white rounded-xl outline-none transition-all placeholder:text-white/30"
                type="text" 
                placeholder="John Doe" 
                required
              />
            </div>
          </div>

          {/* Username */}
          <div className="relative">
            <label className="text-white/80 text-xs font-semibold uppercase tracking-wider ml-1 mb-1 block">Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiUser className="text-white/40" />
              </div>
              <input 
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                className="w-full h-12 pl-11 pr-4 bg-white/5 border border-white/10 focus:border-blue-500/50 focus:bg-white/10 text-white rounded-xl outline-none transition-all placeholder:text-white/30"
                type="text" 
                placeholder="johndoe123" 
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="relative">
            <label className="text-white/80 text-xs font-semibold uppercase tracking-wider ml-1 mb-1 block">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiLock className="text-white/40" />
              </div>
              <input 
                 value={user.password}
                 onChange={(e) => setUser({ ...user, password: e.target.value })}
                className="w-full h-12 pl-11 pr-4 bg-white/5 border border-white/10 focus:border-blue-500/50 focus:bg-white/10 text-white rounded-xl outline-none transition-all placeholder:text-white/30"
                type="password" 
                placeholder="Enter password" 
                required
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="text-white/80 text-xs font-semibold uppercase tracking-wider ml-1 mb-1 block">Confirm Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FiLock className="text-white/40" />
              </div>
              <input 
                value={user.confirmPassword}
                onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
                className="w-full h-12 pl-11 pr-4 bg-white/5 border border-white/10 focus:border-blue-500/50 focus:bg-white/10 text-white rounded-xl outline-none transition-all placeholder:text-white/30"
                type="password" 
                placeholder="Confirm password" 
                required
              />
            </div>
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-3 py-2">
            <div className="relative flex items-center justify-center">
              <input type="checkbox" required className="w-5 h-5 appearance-none border border-white/30 rounded focus:ring-blue-500 focus:ring-2 focus:ring-offset-1 focus:ring-offset-gray-900 bg-white/5 checked:bg-blue-500 transition-colors cursor-pointer" />
              <svg className="absolute w-3 h-3 text-white pointer-events-none hidden peer-checked:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-white/80 text-sm font-light">
              I agree to the Terms & Conditions
            </span>
          </div>

          {/* Signup Button */}
          <button 
            type="submit"
            className="w-full h-12 mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold tracking-wide rounded-xl shadow-lg shadow-blue-500/30 transform transition hover:-translate-y-0.5 active:translate-y-0"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-center text-white/60 text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold hover:underline">
              Sign In
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Signup