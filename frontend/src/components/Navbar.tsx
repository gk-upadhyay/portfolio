import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#f0f0f0", alignItems: "center" }}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      {user ? (
        <>
          <Link to="/profile">Profile</Link>
          <button onClick={logout} style={{ marginLeft: "auto" }}>
            Logout ({user.name})
          </button>
        </>
      ) : (
        <div style={{ marginLeft: "auto", display: "flex", gap: "1rem" }}>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>
      )}
    </nav>
  );
}
