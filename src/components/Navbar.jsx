import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md z-50 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-lg sm:text-xl font-bold text-cyan-400">
          Ajay Nikam
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-cyan-400"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900 px-6 pb-6 space-y-5 text-center text-lg border-t border-white/10">
          <a onClick={closeMenu} href="#about" className="block hover:text-cyan-400 transition">About</a>
          <a onClick={closeMenu} href="#skills" className="block hover:text-cyan-400 transition">Skills</a>
          <a onClick={closeMenu} href="#projects" className="block hover:text-cyan-400 transition">Projects</a>
          <a onClick={closeMenu} href="#contact" className="block hover:text-cyan-400 transition">Contact</a>
        </div>
      )}
    </nav>
  );
}