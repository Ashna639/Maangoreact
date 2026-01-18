import { useState } from "react";
import logo from "../assets/icons/MaAngoLogo.jpg"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-[#0b0f14]/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center">
          <img
            src={logo}
            alt="Maango Tech Labs Logo"
            className="h-10 md:h-12 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">
            <a href="#home" className="hover:text-white transition">Home</a>
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#portfolio" className="hover:text-white transition">Portfolio</a>
            <a href="#process" className="hover:text-white transition">Process</a>
            <a
                href="#contact"
                className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold"
            >
                Contact
            </a>
        </nav>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0b0f14] border-t border-white/10">
            <nav className="flex flex-col px-6 py-4 gap-4 text-gray-300">
                <a href="#home" onClick={() => setOpen(false)}>Home</a>
                <a href="#about" onClick={() => setOpen(false)}>About</a>
                <a href="#services" onClick={() => setOpen(false)}>Services</a>
                <a href="#portfolio" onClick={() => setOpen(false)}>Portfolio</a>
                <a href="#process" onClick={() => setOpen(false)}>Process</a>
                <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="mt-2 px-5 py-2 text-center rounded-full bg-gradient-to-r from-blue-500 to-green-400 text-black font-semibold"
                >
                    Contact
                </a>
            </nav>

        </div>
      )}
    </header>
  );
}
