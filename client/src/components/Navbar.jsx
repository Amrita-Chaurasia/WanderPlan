
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.logo} onClick={closeMenu}>
        ✈ WanderPlan
      </Link>

      <button
        className="nav-menu-button"
        style={styles.menuButton}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      <div
        className={menuOpen ? "nav-links open" : "nav-links"}
        style={styles.links}
      >
        <Link to="/" style={styles.link} onClick={closeMenu}>
          Home
        </Link>

        <Link to="/explore" style={styles.link} onClick={closeMenu}>
          Explore
        </Link>

        <Link to="/my-trips" style={styles.link} onClick={closeMenu}>
          My Trips
        </Link>

        <Link to="/itinerary" style={styles.link} onClick={closeMenu}>
          AI Itinerary
        </Link>

        <Link to="/packing-checklist" style={styles.link} onClick={closeMenu}>
          Packing List
        </Link>

        <Link to="/budget-breakdown" style={styles.link} onClick={closeMenu}>
          Budget Planner
        </Link>

        {user ? (
          <button onClick={handleLogout} style={styles.logoutButton}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={styles.link} onClick={closeMenu}>
            Login
          </Link>
        )}

        <Link to="/register" style={styles.signup} onClick={closeMenu}>
          Sign Up
        </Link>

        <Link to="/create-trip" style={styles.button} onClick={closeMenu}>
          Plan a Trip
        </Link>
      </div>

      <style>{`
        .nav-menu-button {
          display: none;
        }

        @media (max-width: 768px) {
          .nav-menu-button {
            display: block !important;
          }

          .nav-links {
            display: none !important;
          }

          .nav-links.open {
            display: flex !important;
            flex-direction: column;
            align-items: stretch;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            padding: 20px;
            background: #123B4A;
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
            gap: 20px;
            z-index: 1000;
            box-sizing: border-box;
          }

          .nav-links.open a {
            color: white !important;
          }
        }
      `}</style>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "relative",
    width: "100%",
    padding: "16px 20px",
    backgroundColor: "#123B4A",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    boxSizing: "border-box",
    zIndex: 100,
  },

  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#ffffff",
    textDecoration: "none",
    whiteSpace: "nowrap",
  },

  menuButton: {
    background: "none",
    border: "none",
    color: "#ffffff",
    cursor: "pointer",
    padding: "5px",
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  },

  link: {
    textDecoration: "none",
    color: "#ffffff",
    fontSize: "15px",
  },

  signup: {
    textDecoration: "none",
    color: "#20A39E",
    fontWeight: "bold",
  },

  button: {
    textDecoration: "none",
    backgroundColor: "#20A39E",
    color: "#ffffff",
    padding: "11px 18px",
    borderRadius: "7px",
    fontWeight: "bold",
    textAlign: "center",
  },

  logoutButton: {
    backgroundColor: "#20A39E",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Navbar;
