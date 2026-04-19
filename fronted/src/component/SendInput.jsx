// import React from 'react'
// import { IoSend } from "react-icons/io5";

// const SendInput = () => {
//   return (
//     <div className="w-full p-3 bg-gray-900">
//       <form>
//         <div className='w-full relative'>
          
//           {/* Input */}
//           <input 
//             type='text'
//             placeholder='Send a message...'
//             className='w-full p-3 pr-12 text-sm rounded-lg bg-gray-700 text-white outline-none'
//           />

//           {/* Send Button */}
//           <button 
//             type='submit'
//             className='absolute inset-y-0 right-2 flex items-center text-white'
//           >
//             <IoSend size={20}/>
//           </button>

//         </div>
//       </form>
//     </div>
//   )
// }

// export default SendInput




// import React from 'react'
// import { IoSend } from "react-icons/io5";

// const SendInput = () => {
//   return (
//     <div className="w-full p-3 bg-gray-800 border-t border-gray-700">
//       <form>
//         <div className='w-full relative'>
          
//           <input 
//             type='text'
//             placeholder='Send a message...'
//             className='w-full p-3 pr-12 rounded-lg bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all'
//           />

//           <button 
//             type='submit'
//             className='absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-white transition-colors'
//           >
//             <IoSend size={20}/>
//           </button>

//         </div>
//       </form>
//     </div>
//   )
// }

// export default SendInput;




// import React, { useState } from 'react';
// import { IoSend } from "react-icons/io5";
// import axios from 'axios';
// import { useDispatch, useSelector } from 'react-redux';
// import { setMessages } from '../redux/messageSlice';

// const SendInput = () => {
  
//   const [message,setMessage]=useState("");
//   const dispatch =useDispatch();
//   const {selectedUser}=useSelector(store=>store.user);
//   const {messages} =useSelector(store=>store.message);
//     const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     // ✅ safety checks
//     if (!message.trim()) return;
//     if (!selectedUser?._id) return;

//     try {
//       const res = await axios.post(
//         `http://localhost:8080/api/v1/message/send/${selectedUser._id}`,
//         { message }, // ✅ body
//         {
//           headers: {
//             "Content-Type": "application/json" // ✅ correct
//           },
//           withCredentials: true
//         }
//       );
//       dispatch(setMessages([...messages,res?.data?.newMessage]));

//       // 🔥 optional: Redux me add kar sakte ho
//       // dispatch(addMessage(res.data));

//       setMessage(""); // ✅ clear input

//     } catch (error) {
//       console.log(error);
//     }
//   };
//   return (
//     <div className="w-full p-4 bg-transparent min-w-fit">
//       <form onSubmit={onSubmitHandler}>
//         <div className='w-full relative group'>
//           <input 
//            value={message}
//            onChange={(e)=>setMessage(e.target.value)}
//             type='text'
//             placeholder='Send a message...'
//             className='w-full p-3.5 pr-12 rounded-xl bg-gray-900/60 backdrop-blur-lg text-white outline-none border border-white/10 focus:border-blue-500/50 transition-all placeholder:text-gray-500 text-sm'
//           />
//           <button 
//             type='submit'
//             className='absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-blue-400 transition-all active:scale-90'
//           >
//             <IoSend size={22}/>
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SendInput;




//gemnin code






import React, { useState } from 'react';
import { IoSend } from "react-icons/io5";
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { setMessages } from '../redux/messageSlice';

const SendInput = () => {
  
  const [message,setMessage]=useState("");
  const dispatch =useDispatch();
  const {selectedUser}=useSelector(store=>store.user);
  const {messages} =useSelector(store=>store.message);
  const onSubmitHandler = async (e) => {
  e.preventDefault();
  if (!message.trim() || !selectedUser?._id) return;

  try {
    const res = await axios.post(
      `http://localhost:8080/api/v1/message/send/${selectedUser._id}`,
      { message },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true
      }
    );

    // FIX: Make sure res.data.newMessage contains 'senderId'
    // If your backend only returns the message text, you might need to manually add senderId:
    const newMsg = res?.data?.newMessage;
    
    // Safety: If backend forgets senderId in response, inject it from authUser
    if(newMsg && !newMsg.senderId) {
       newMsg.senderId = authUser._id; 
    }

    dispatch(setMessages([...messages, newMsg]));
    setMessage("");
  } catch (error) {
    console.log("Send Error:", error);
  }
};



  return (
    <div className="w-full p-4 bg-transparent min-w-fit">
      <form onSubmit={onSubmitHandler}>
        <div className='w-full relative group'>
          <input 
           value={message}
           onChange={(e)=>setMessage(e.target.value)}
            type='text'
            placeholder='Send a message...'
            className='w-full p-3.5 pr-12 rounded-xl bg-gray-900/60 backdrop-blur-lg text-white outline-none border border-white/10 focus:border-blue-500/50 transition-all placeholder:text-gray-500 text-sm'
          />
          <button 
            type='submit'
            className='absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-blue-400 transition-all active:scale-90'
          >
            <IoSend size={22}/>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SendInput;

