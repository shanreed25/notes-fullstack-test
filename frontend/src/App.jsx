import { useEffect, useState } from "react";

import "./App.css";
import { Route, Routes, Navigate } from "react-router";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NavBar from "./components/NavBar";

// bring in our environment variable 
export const BASE_URL = import.meta.env.VITE_BASE_URL

// export const BASE_URL = import.meta.env.VITE_BASE_URL
function App() {
  const [user, setUser] = useState({});

  // async function getData() {
  //   try {
  //     const res = await fetch("http://localhost:3000");
  //     const data = await res.json();
  //     console.log(data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // }

  // useEffect(() => {
  //   getData();
  // }, []);

  // async function checkLoggedInUser(){
  //   try {
  //     //fetch("http://localhost:3000/users", {options object})
  //     const response = await fetch("http://localhost:3000/users", {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem("token")}`,
  //       },
  //     });

  //     const data = await response.json()

  //     if(!response.ok){
  //       throw new Error(data)
  //     }

  //     console.log(data);
  //     setUser(data)
  //   } catch (err) {//token is invalid so log user out
  //     logout()
  //     console.log(err);
  //   }
  // }

  //   useEffect(() => {
  //     if (localStorage.getItem("token")){
  //       checkLoggedInUser()
  //     }
      
  //   }, []);

    function logout(){
      setUser({})
      localStorage.removeItem('token')
    }

  const isLoggedIn = user.username || localStorage.getItem("token");

  return (
    <div>
      {/* {user.username} */}
      <Routes>
        <Route element={<NavBar user={user} isLoggedIn={isLoggedIn} logout={logout}/>}>
          <Route
            path="/"
            element={
              isLoggedIn ? <Homepage user={user} /> : <Navigate to="/login" />
            }
          />
          <Route
            path="/login"
            element={
              !isLoggedIn ? <Login setUser={setUser} /> : <Navigate to="/" />
            }
          />
          <Route
            path="/register"
            element={!isLoggedIn ? <Register /> : <Navigate to="/" />}
          />
          <Route
            path="*"
            element={<Navigate to={isLoggedIn ? "/" : "/login"} />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
