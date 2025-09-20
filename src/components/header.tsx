import { useState } from "react";
import { useNavigate } from "react-router-dom";
//  Import logo from assets folder
 import flashcardLogo from "../assets/flashcard.jpg";


export default function Header() {
  const navigate = useNavigate();
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);

  return (
    <header className="bg-green-100 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Left Section: Logo + App Name */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={flashcardLogo}
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-green-700 font-bold text-xl">Flashcards</span>
        </div>

        {/* Center Section: Links */}
        <div className="hidden md:flex space-x-6 text-green-700 font-medium">
          <button onClick={() => navigate("/")}>Home</button>

          {/* About Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowAbout(!showAbout);
                setShowContact(false);
              }}
              className="hover:text-green-800"
            >
              About
            </button>
            {showAbout && (
              <div className="absolute left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg p-4 text-sm text-gray-700 z-10">
                <p>
                  Flashcards helps students practice and revise important topics
                  through interactive learning tools. 
                </p>
              </div>
            )}
          </div>

          {/* Contact Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowContact(!showContact);
                setShowAbout(false);
              }}
              className="hover:text-green-800"
            >
              Contact
            </button>
            {showContact && (
              <div className="absolute left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg p-4 text-center text-gray-700 z-10">
                <p className="font-semibold">📧 support@flashcards.com</p>
                <p className="text-xs text-gray-500 mt-1">
                  Reach us via email or chat for any queries.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Section: Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={() => navigate("/Login")}
            className="px-4 py-1 border border-green-600 text-green-700 rounded-full hover:bg-green-200 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/Signup")}
            className="px-4 py-1 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}

