
import { Link, NavLink } from "react-router-dom";
import { Building2, Heart, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Building2 size={28} />
        <span>EstatePro</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        <NavLink to="/properties" onClick={() => setMenuOpen(false)}>Properties</NavLink>
        <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>
          <Heart size={16} /> Favorites
        </NavLink>
        <NavLink to="/add-property" onClick={() => setMenuOpen(false)}>Add Property</NavLink>
        <NavLink to="/admin" onClick={() => setMenuOpen(false)}>Admin</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
