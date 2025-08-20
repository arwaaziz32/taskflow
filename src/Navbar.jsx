import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="w-full py-4 flex items-center justify-between">
        {/* Logo on far left */}
        <div className="text-2xl font-bold text-purple-700 pl-6">TaskFlow</div>

        {/* Desktop Navigation on far right */}
        <div className="hidden md:flex space-x-8 text-gray-700 font-medium pr-6">
          <a href="#home" className="hover:text-purple-600 transition">Home</a>
          <a href="#features" className="hover:text-purple-600 transition">Features</a>
          <a href="#testimonies" className="hover:text-purple-600 transition">Testimonies</a>
          <a href="#pricing" className="hover:text-purple-600 transition">Pricing</a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-purple-700 text-2xl focus:outline-none pr-6"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <a href="#home" className="block py-2 text-gray-700 hover:text-purple-600">Home</a>
          <a href="#features" className="block py-2 text-gray-700 hover:text-purple-600">Features</a>
          <a href="#testimonies" className="block py-2 text-gray-700 hover:text-purple-600">Testimonies</a>
          <a href="#pricing" className="block py-2 text-gray-700 hover:text-purple-600">Pricing</a>
        </div>
      )}
    </nav>
  );
}
