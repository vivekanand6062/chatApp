import React, { useState } from 'react'
import { IoSearchSharp, IoLogOutOutline } from "react-icons/io5";
import OtherUsers from './OtherUsers';
import axios from 'axios';
import toast from "react-hot-toast"
import { useNavigate} from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux';
import { setAuthUser, setOtherUsers } from '../redux/userSlice';

const Sidebar = () => {
  const [search,setSearch]=useState("");
  const {otherUsers}=useSelector(store=>store.user);
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const logoutHandler=async ()=>{
    try{
      const res=await axios.get(`http://localhost:8080/api/v1/user/logout`);
      navigate("/login");
      toast.success(res.data.message);
      dispatch(setAuthUser(null));
      localStorage.removeItem("chat-user");

    }catch(error){
      console.log(error);
    }
  }
  const searchSubmitHandler=(e)=>{
    e.preventDefault();
    if (!search) return;
    const conversationUser=otherUsers?.find((user)=>user?.FullName?.toLowerCase().includes(search.toLowerCase()));
    if(conversationUser){
      dispatch(setOtherUsers([conversationUser]));
    }else{
      toast.error("User not found")
    }
  }

  return (
    <div className="w-full h-full flex flex-col p-4 bg-black/20 backdrop-blur-md rounded-l-2xl">

      {/* Search */}
      <form onSubmit={searchSubmitHandler} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full p-1 pl-4 focus-within:bg-white/10 focus-within:border-indigo-500/50 transition-all shadow-inner">
        <input
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          type="text"
          placeholder="Search friends..."
          className="w-full bg-transparent text-white/90 placeholder-white/40 outline-none text-sm"
        />
        <button
          type="submit"
          className="w-9 h-9 flex items-center justify-center rounded-full bg-indigo-500 hover:bg-indigo-600 text-white transition-colors"
        >
          <IoSearchSharp size={18} />
        </button>
      </form>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-6"></div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mb-4 space-y-2">
        <OtherUsers />
      </div>

      {/* Logout */}
      <button onClick={logoutHandler} className="mt-auto w-full group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-white/5 p-3 font-semibold text-red-400 hover:text-white border border-white/10 hover:border-red-500/50 transition-all duration-300 shadow-md">
        <span className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/90 transition-all duration-300"></span>
        <IoLogOutOutline size={20} className="relative z-10" />
        <span className="relative z-10">Sign Out</span>
      </button>

    </div>
  )
}

export default Sidebar