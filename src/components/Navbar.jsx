
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  TrendingUp,
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { name: "Home", href: "/" },
    { name: "Resources", href: "/resources"},
    { name: "SEO Tools", href: "/tools"},
    { name: "Blog", href: "/blog" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Advertise With Us", href: "/advertise-with-us" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar" id="top">
      <div className="nav-container">

        {/* LOGO */}
        <Link to="/" className="logo" onClick={closeMenu}>
          <TrendingUp className="logo-icon" size={36} />

          <div className="logo-text">
            <h2>SEO Hub</h2>
            <span>Discover • Learn • Grow</span>
          </div>
        </Link>

        {/* NAVIGATION */}
        <nav
          className={`nav-links ${menuOpen ? "active" : ""}`}
          id="main-navigation"
        >
          {links.map((link) => (
            <Link
              to={link.href}
              key={link.name}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/submit-resource"
            className="mobile-submit-btn"
            onClick={closeMenu}
          >
            Submit Resource
          </Link>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="nav-actions">
          <button
            className="search-icon"
            type="button"
            aria-label="Search resources"
            onClick={() => navigate("/resources")}
          >
            <Search size={19} />
          </button>

          <Link to="/submit-resource" className="submit-btn">
            Submit Resource
          </Link>
        </div>

        {/* MOBILE MENU */}
        <button
          className="mobile-menu"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
