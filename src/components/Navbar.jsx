import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <Link to="/" className="navbar-logo">MovieFlix</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/">Series</Link>
        <Link to="/">Movies</Link>
      </div>
    </nav>
  );
};
export default Navbar;
