// import React from 'react'

// const Message = () => {
//   return (
//     <div className='chat chat-end'>
//         <div>
//             <div>
//                 <img src="" alt="taiwind css chat bubble component" />
//             </div>
//         </div>
//         <div className='chat-header'>
//             <time className='text-xs opacity-50'></time>
//         </div>
//         <div className='chat-bubble'>
//             you were the choose clip

//         </div>

//     </div>
//   )
// }

// export default Message





// import React from 'react'

// const Message = () => {
//   return (
//     /* 'chat-end' poore block ko right mein dhakelta hai */
//     <div className='chat chat-end mb-2 px-4'>
        
//         {/* 1. Profile Photo - Circular & Just beside message */}
//         <div className='chat-image avatar'>
//             <div className='w-9 h-9 rounded-full border border-white/20 shadow-sm'>
//                 <img 
//                   src="https://i.pinimg.com/236x/db/1f/9a/db1f9a3eaca4758faae5f83947fa807c.jpg" 
//                   alt="user profile" 
//                   className="object-cover"
//                 />
//             </div>
//         </div>

//         {/* 2. Chat Header (Optional: Name/Time) */}
//         <div className='chat-header mb-1 text-[10px] opacity-50 text-white mr-1'>
//             12:45 PM
//         </div>

//         {/* 3. Message Bubble - WhatsApp Green or Dark Glass Look */}
//         {/* 'chat-bubble' automatically adapts to 'chat-end' direction */}
//         <div className='chat-bubble text-white bg-[#054d44] backdrop-blur-md border border-white/5 shadow-md max-w-[70%]'>
//             You were the Chosen One!
//         </div>

//         {/* 4. Delivery Status */}
//         <div className="chat-footer opacity-50 text-[10px] mt-1 text-blue-400">
//             Seen
//         </div>

//     </div>
//   )
// }

// export default Message





// import React, { useEffect, useRef } from 'react';
// import { useSelector } from 'react-redux';

// const Message = ({ isSender = true ,message}) => {
//   const scroll = useRef();
//   const {authUser}=useSelector(store=>store.user);
//   useEffect(()=>{
//     scroll.current?.scrollIntoView({behavior:"smooth"})
//   },[message]);
//   return (
//     <div ref={scroll} className={`flex w-full mb-4 ${isSender ? "justify-end" : "justify-start"} px-2`}>
//       <div className={`flex gap-2 max-w-[80%] ${isSender ? "flex-row" : "flex-row-reverse"} items-end`}>
        
//         {/* Message Content */}
//         <div className={`flex flex-col ${isSender ? "items-end" : "items-start"}`}>
//           <div className={`px-4 py-2 rounded-2xl shadow-lg border border-white/10 backdrop-blur-md 
//             ${isSender 
//               ? "bg-[#054d44]/90 text-white rounded-tr-none" 
//               : "bg-gray-800/80 text-white rounded-tl-none"}`}>
//             <p className='text-sm leading-relaxed'>{message?.message}</p>
//           </div>
          
//           {/* Time & Status */}
//           <div className='flex items-center gap-1 mt-1 px-1'>
//             <span className='text-[10px] opacity-60 text-white'>12:45 PM</span>
//             {isSender && <span className='text-[10px] text-blue-400 font-bold'>✓✓</span>}
//           </div>
//         </div>

//         {/* Avatar */}
//         <div className='min-w-fit'>
//           <div className='w-8 h-8 rounded-full overflow-hidden border border-white/20 shadow-sm'>
//             <img 
//               src="https://i.pinimg.com/236x/db/1f/9a/db1f9a3eaca4758faae5f83947fa807c.jpg" 
//               alt="user" 
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Message;



// import React, { useEffect, useRef } from 'react';
// import { useSelector } from 'react-redux';
// const Message = ({ message }) => {
//   const scroll = useRef();
//   const { authUser } = useSelector(store => store.user);

//   const isSender = authUser?._id === message?.senderId;

//   useEffect(() => {
//     scroll.current?.scrollIntoView({ behavior: "smooth" });
//   }, [message]);

 

//   return (
//     <div
//       ref={scroll}
//       className={`flex w-full mb-4 ${
//         isSender ? "justify-end" : "justify-start"
//       } px-2`}
//     >
//       <div
//         className={`flex gap-2 max-w-[80%] ${
//           isSender ? "flex-row" : "flex-row-reverse"
//         } items-end`}
//       >
//         {/* Message */}
//         <div className={`flex flex-col ${isSender ? "items-end" : "items-start"}`}>
//           <div
//             className={`px-4 py-2 rounded-2xl shadow-lg border border-white/10 backdrop-blur-md 
//             ${
//               isSender
//                 ? "bg-[#054d44]/90 text-white rounded-tr-none"
//                 : "bg-gray-800/80 text-white rounded-tl-none"
//             }`}
//           >
//             <p className="text-sm">{message?.message}</p>
//           </div>

//           <div className="flex items-center gap-1 mt-1 px-1">
//             <span className="text-[10px] opacity-60 text-white">12:45 PM</span>
//             {isSender && (
//               <span className="text-[10px] text-blue-400 font-bold">✓✓</span>
//             )}
//           </div>
//         </div>

//         {/* Avatar */}
//         <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
//           <img
//             src="https://i.pinimg.com/236x/db/1f/9a/db1f9a3eaca4758faae5f83947fa807c.jpg"
//             alt="user"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Message;







////gemini codee


import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

const Message = ({ message }) => {
  const scroll = useRef();
  const { authUser } = useSelector(store => store.user);

  // CRITICAL FIX: Convert both to String to avoid Type Mismatch
  // Also check if your backend uses 'senderId' or 'sender'
  const isSender = String(authUser?._id) === String(message?.senderId || message?.sender);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  return (
    <div
      ref={scroll}
      className={`flex w-full mb-4 ${isSender ? "justify-end" : "justify-start"} px-2`}
    >
      <div
        className={`flex gap-2 max-w-[80%] ${
          isSender ? "flex-row" : "flex-row-reverse"
        } items-end`}
      >
        {/* Message Bubble */}
        <div className={`flex flex-col ${isSender ? "items-end" : "items-start"}`}>
          <div
            className={`px-4 py-2 rounded-2xl shadow-lg border border-white/10 backdrop-blur-md 
            ${
              isSender
                ? "bg-[#054d44]/90 text-white rounded-tr-none"
                : "bg-gray-800/80 text-white rounded-tl-none"
            }`}
          >
            <p className="text-sm">{message?.message}</p>
          </div>

          <div className="flex items-center gap-1 mt-1 px-1">
            <span className="text-[10px] opacity-60 text-white">12:45 PM</span>
            {isSender && (
              <span className="text-[10px] text-blue-400 font-bold">✓✓</span>
            )}
          </div>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 min-w-[8] rounded-full overflow-hidden border border-white/20">
          <img
            src={isSender ? authUser?.profilePhoto : "https://i.pinimg.com/236x/db/1f/9a/db1f9a3eaca4758faae5f83947fa807c.jpg"}
            alt="user"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default Message;

