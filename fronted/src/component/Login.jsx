import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { setAuthUser } from '../redux/userSlice';
import { socket } from '../socket'; // ✅ socket import
import { FiLock, FiUser } from "react-icons/fi";

export const Login = () => {

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `http://localhost:8080/api/v1/user/login`,
        user,
        {
          headers: {
            'Content-Type': 'application/json'
          },
          withCredentials: true
        }
      );

      // ✅ check response
      console.log("Login Response:", res.data);

      // ✅ save user in redux
      dispatch(setAuthUser(res.data));
      localStorage.setItem("chat-user", JSON.stringify(res.data));

      // ✅ SOCKET CONNECT (IMPORTANT)
      const userData = res.data;

      socket.io.opts.query = {
        userId: userData._id,  // 👈 ensure this exists
      };

      if (!socket.connected) {
        socket.connect();
      }

      // ✅ redirect
      navigate("/");

    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Bad Request");
    }

    // reset form
    setUser({
      username: "",
      password: ""
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[url('https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <div className="relative w-full max-w-md p-8 rounded-3xl shadow-2xl bg-white/10 backdrop-blur-xl border border-white/20 z-10 mx-4">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-sans tracking-tight mb-2">Welcome Back</h1>
          <p className="text-white/60 text-sm">Please enter your details to sign in.</p>
        </div>

        <form className="space-y-6" onSubmit={onSubmitHandler}>
          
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
                placeholder="Enter username"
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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full h-12 mt-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold tracking-wide rounded-xl shadow-lg shadow-blue-500/30 transform transition hover:-translate-y-0.5 active:translate-y-0"
          >
            Sign In
          </button>

          {/* Register Link */}
          <p className="text-center text-white/60 text-sm mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-400 hover:text-blue-300 font-semibold hover:underline">
              Create one
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};