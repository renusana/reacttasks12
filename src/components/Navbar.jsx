// src/components/Navbar.jsx

import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        padding: "15px",
        background: "#944f0eff",
        color: "#fff",
        display: "flex",
        gap: "20px",
        fontWeight: "bold",
        fontSize: "20px"
      }}
    >
      <Link style={{ color: "white", textDecoration: "none" }} to="/">Home</Link>
      <Link style={{ color: "white", textDecoration: "none" }} to="/users">Users</Link>
    </nav>
  );
};

export default Navbar;
