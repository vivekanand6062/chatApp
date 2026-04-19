import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "./component/HomePage";
import { Login } from "./component/Login";
import Signup from "./component/signup";
import axios from "axios";

import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { setOnlineUsers, setAuthUser } from "./redux/userSlice";
import { socket } from "./socket"; 

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/register",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
]);

function App() {
  const { authUser } = useSelector(store => store.user);
  const dispatch = useDispatch();

  // Load User to restore session from JWT Token (cookie)
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/user/check", {
          withCredentials: true,
        });
        dispatch(setAuthUser(res.data));
      } catch (error) {
        dispatch(setAuthUser(null));
      }
    };
    if (!authUser) {
      loadUser();
    }

    // Handle cross-tab logout synchronization
    const handleStorageChange = () => {
      if (!localStorage.getItem("chat-user")) {
        dispatch(setAuthUser(null));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };

  }, [dispatch, authUser]);

  useEffect(() => {
    if (authUser?._id) {
      // ✅ SET QUERY
      socket.io.opts.query = {
        userId: authUser._id,
      };

      // ✅ CONNECT SOCKET
      if (!socket.connected) {
        socket.connect();
      }

      // ✅ LISTEN ONLINE USERS
      socket.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });

    } else {
      // ✅ DISCONNECT SOCKET IF NOT LOGGED IN
      if (socket.connected) {
        socket.disconnect();
      }
      dispatch(setOnlineUsers([]));
    }

    return () => {
      socket.off("getOnlineUsers"); 
    };

  }, [authUser, dispatch]);

  return (
    <div className="h-screen w-full bg-black">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
