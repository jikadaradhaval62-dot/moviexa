import React from "react";
import { NavLink } from "react-router-dom";
import { useGlobalContext } from "./context";

const Navbar = () => {
  const { favs } = useGlobalContext();

  return (
    <header className="nav">
      <NavLink to="/" className="nav-logo">
        MovieXa
      </NavLink>

      <nav className="nav-links">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/favourites" className="nav-link">
          Favourites <span className="badge">{favs.length}</span>
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;