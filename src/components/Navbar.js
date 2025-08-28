import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>My Blog App</h2>
      <div style={styles.links}>
        <Link style={styles.link} to="/">
          Home
        </Link>

        {token ? (
          <>
            <Link style={styles.link} to="/blogs">
              Blogs
            </Link>
            <Link style={styles.link} to="/create">
              Create Blog
            </Link>
            <button style={styles.button} onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link style={styles.link} to="/login">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#333",
    color: "white",
  },
  logo: { margin: 0 },
  links: { display: "flex", gap: "15px", alignItems: "center" },
  link: { color: "white", textDecoration: "none" },
  button: {
    padding: "5px 10px",
    backgroundColor: "red",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
};

export default Navbar;
