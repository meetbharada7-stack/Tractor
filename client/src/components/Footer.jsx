import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" to="/">field<span className="brand-and">&amp;</span>found</Link>
      <p>Good machines. Honest deals. Better harvests.</p>
      <span>© {new Date().getFullYear()} Field &amp; Found</span>
    </footer>
  );
}

