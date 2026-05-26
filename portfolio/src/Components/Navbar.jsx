import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    /* Changed 'fixed' to 'relative' and removed 'top-0 left-0' as they aren't needed for relative flow */
    <nav className="relative w-full z-50 bg-black py-3">
      
      {/* Main Navbar Container */}
      <div className="w-full px-6 md:px-16   py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1
          className="text-2xl font-medium text-white  font-mono"
         >
          MyPortfolio
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 font-mono text-xl text-white ">
          <Link   to="/">Home</Link>
          <Link  to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl "
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all
          duration-500
         
           left-0
    w-full
          block 
            absolute
          bg-black/85
          ${open ? "max-h-96 py-6" : "max-h-0"}
        `}
      >
        <div className="flex flex-col items-center gap-6 font-mono text-xl text-white">
          <Link onClick={() => setOpen(false)} to="/">Home</Link>
          <Link onClick={() => setOpen(false)} to="/about">About</Link>
          <Link onClick={() => setOpen(false)} to="/projects">Projects</Link>
          <Link onClick={() => setOpen(false)} to="/skills">Skills</Link>
          <Link onClick={() => setOpen(false)} to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}