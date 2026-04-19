import React, { useEffect } from 'react'
import Sidebar from './sidebar'
import MessageContainer from './messageContainer'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export const HomePage = () => {
  const { authUser } = useSelector(store => store.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authUser) {
      navigate('/login');
    }
  }, [authUser, navigate]);

  if (!authUser) return null; // Avoid rendering flash before redirect

  return (
    // Outer container
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-900 via-gray-900 to-black select-none">
      
      {/* Main Chat Box - Premium Glassmorphism */}
      <div className="flex w-[90%] max-w-5xl h-[85%] rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
        
        {/* Sidebar */}
        <div className="w-1/3 h-full border-r border-white/10">
          <Sidebar />
        </div>

        {/* Message Container */}
        <div className="w-2/3 h-full">
          <MessageContainer />
        </div>

      </div>

    </div>
  )
}

