// React Dynamic Routing: Day 17 Task

import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home.jsx";
import Users from "./components/Users.jsx";
import UserDetails from "./components/UserDetails.jsx";
import UserPosts from "./components/UserPosts.jsx";
import Navbar from "./components/Navbar.jsx";


function App() {
  return (
    <div style={{ color: "purple", fontSize: "20px" }}>
      <Navbar />
      <Routes>

        {/* Basic */}
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />


        {/* Dynamic Routes */}
        <Route path="/user/:id" element={<UserDetails />} />
        <Route path="/user/:id/:name" element={<UserDetails />} />


        {/* Optional Parameter */}
        <Route path="/user/:id?" element={<UserDetails />} />


        {/* Nested Route */}
        <Route path="/user/:id/posts" element={<UserPosts />} />


      </Routes>
    </div>
  );
}


export default App;