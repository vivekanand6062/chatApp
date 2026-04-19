// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setMessages } from "../redux/messageSlice";

// const  useGetRealTimeMessage=()=>{
//     const {socket}=useSelector(store=>store.socket);
//     const dispatch=useDispatch();
//     const {messages}=useSelector(store=>store.message);
//     useEffect(()=>{
//         socket?.on("newMessage",(newMessage)=>{
//             dispatch(setMessages([...messages,newMessage]));
//         })

//     },[socket,setMessages,messages])

// }

// export default useGetRealTimeMessage;



import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addMessage } from "../redux/messageSlice";
import { socket } from "../socket";

const useGetRealTimeMessage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    socket.on("newMessage", (newMessage) => {
      dispatch(addMessage(newMessage));
    });

    return () => socket.off("newMessage");
  }, [dispatch]);
};

export default useGetRealTimeMessage;