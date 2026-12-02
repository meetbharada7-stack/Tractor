import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Field and Found home">
        <span className="brand-mark">F</span>
        <span>field<span className="brand-and">&amp;</span>found</span>
      </NavLink>
      <nav className="navigation" aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/inventory">Tractors</NavLink>
        <NavLink to="/about">Our story</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink className="nav-admin" to="/admin">Manage inventory</NavLink>
      </nav>
    </header>
  );
}

