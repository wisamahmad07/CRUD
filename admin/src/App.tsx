import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import UsersList from "./components/Users";
import Navbar from "./components/Navbar";
import TaskManager from "./components/TaskManager";

const App = () => {
  const [token, setToken] = useState<string>(
    localStorage.getItem("token") || ""
  );
  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer />
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <div className="flex w-full">
            <div className="w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/users" element={<UsersList token={token} />} />
                <Route path="/tasks" element={<TaskManager token={token} />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
