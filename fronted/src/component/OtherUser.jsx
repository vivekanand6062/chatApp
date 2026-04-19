import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../redux/userSlice';

export const OtherUser = ({user}) => {
  const dispatch = useDispatch();
  const {selectedUser, onlineUsers} = useSelector(store => store.user);

  const isSelected = selectedUser?._id === user?._id;
  const isOnline = onlineUsers?.includes(user?._id);

  const selectedUserHandler = () => {
    dispatch(setSelectedUser(user));
  }
  
  return (
    <>
      <div 
        onClick={() => selectedUserHandler(user)} 
        className={`group flex items-center gap-4 p-3 cursor-pointer rounded-xl transition-all duration-300 transform outline-none mx-1 ${isSelected ? 'bg-indigo-600/30 shadow-lg border border-indigo-500/50' : 'hover:bg-white/10 hover:translate-x-1 border border-transparent'} `}
      >
        {/* Avatar */}
        <div className="relative">
          <div className={`relative w-12 h-12 rounded-full overflow-hidden transition-all duration-300 ${isSelected ? 'border-2 border-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.5)]' : 'border border-white/20 group-hover:border-white/50'}`}>
            <img
              src={user?.profilePhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username || 'user'}`}
              alt="user avatar"
              className="w-full h-full object-cover bg-gray-800"
            />
          </div>
          {isOnline && (
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#1a1a2e] rounded-full"></span>
          )}
        </div>

        {/* Name */}
        <div className="flex flex-col">
          <p className={`font-semibold tracking-wide text-sm transition-colors duration-300 ${isSelected ? 'text-indigo-100' : 'text-white/80 group-hover:text-white'}`}>
            {user?.FullName}
          </p>
          {isOnline && <span className="text-xs text-green-400 opacity-80">Active now</span>}
        </div>

      </div>
    </>
  )
}