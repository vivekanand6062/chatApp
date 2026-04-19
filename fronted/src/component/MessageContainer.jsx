import React, { useEffect } from "react";
import SendInput from "./sendInput";
import { Messages } from "./Messages";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { PiChatCircleTextLight } from "react-icons/pi";

const MessageContainer = () => {
  const {selectedUser, authUser, onlineUsers} = useSelector(store => store.user);
  const dispatch = useDispatch();

  const isOnline = onlineUsers?.includes(selectedUser?._id);

  useEffect(() => {
    return () => dispatch(setSelectedUser(null));
  }, [dispatch]);

  return (
    <>
    {
      selectedUser !== null ? (
        <div className="flex flex-col h-full w-full bg-white/5 backdrop-blur-md text-white overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center gap-4 p-4 bg-black/40 backdrop-blur-lg border-b border-white/10 shadow-sm z-10 transition-all duration-300">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-all duration-300">
                <img
                  src={selectedUser?.profilePhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedUser?.username || 'user'}`}
                  alt="profile"
                  className="w-full h-full object-cover bg-gray-800"
                />
              </div>
              <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-gray-900 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-500'}`}></span>
            </div>
            
            <div className="flex flex-col">
              <p className="font-semibold text-lg tracking-tight text-white/90">
                {selectedUser?.FullName}
              </p>
              <span className={`text-xs font-medium ${isOnline ? 'text-green-400' : 'text-gray-400'}`}>
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <Messages />

          {/* SendInput */}
          <SendInput />

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-full w-full text-center bg-white/5 backdrop-blur-sm p-8">
          <div className="p-8 rounded-full bg-white/5 border border-white/10 shadow-2xl mb-8 animate-pulse shadow-indigo-500/20">
            <PiChatCircleTextLight className="text-8xl text-indigo-400 opacity-80" />
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 drop-shadow-sm font-sans flex flex-col gap-2">
            <span>Welcome back,</span>
            <span>{authUser?.FullName || 'User'}!</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 max-w-md font-light">
            Select a conversation from the sidebar to continue chatting or start a new message.
          </p>
        </div>
      )
    }
    </>
  );
};

export default MessageContainer;
