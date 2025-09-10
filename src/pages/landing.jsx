import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
    <nav className="shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <h1 className="text-xl font-semibold font-serif text-gray-800">📚 Core-Library</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-bold text-gray-800">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/about" className="hover:text-gray-200">About</Link>
          <Link to="/store" className="hover:text-gray-200">Store</Link>
          <Link to="/contact" className="hover:text-gray-200">Contact Us</Link>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="font-bold text-gray-800">Sign up / Login</button>
          <button className="px-4 py-2 rounded-3xl border text-gray-800 border-gray-200 font-bold">
            Download App
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>

      {/* Mobile Menu (dropdown) */}
      {open && (
        <div className="md:hidden  px-6 py-4 space-y-4">
          <Link to="/" className="block hover:text-gray-200">Home</Link>
          <Link to="/about" className="block hover:text-gray-200">About</Link>
          <Link to="/store" className="block hover:text-gray-200">Store</Link>
          <Link to="/contact" className="block hover:text-gray-200">Contact Us</Link>

          <button className="block w-full text-left font-bold">Sign up / Login</button>
          <button className="block w-full mt-2 px-4 py-2 rounded-3xl border border-gray-200 font-bold">
            Download App
          </button>
        </div>
      )}
    </nav>
    <div className="w-full h-auto bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-20">
      <div>
        <h1 className="text-3xl md:text-6xl text-gray-600 font-bold font-serif  px-20 py-20">Expand Your Mind, <br /> reading a book</h1>
      <p className="text-gray-400 -mt-18 px-20">Books are truly magical. They can teach us new ideas, open our <br /> minds to different worlds, and transport us across time and space. <br /> They can comfort us in moments of loneliness, or push us out of <br /> our comfort zone and challenge how we see the world. </p>
      </div>
       </div>
    </div>
    </>
  );
}
