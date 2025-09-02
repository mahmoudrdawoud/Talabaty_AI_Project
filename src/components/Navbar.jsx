// src/components/Navbar.jsx
import React, { useState, useContext } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FaUserCircle } from "react-icons/fa";
import { UserContext } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  ///////////////////////////////////////////////////////
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm(`هل أنت متأكد من تسجيل الخروج كـ ${user.fullName}?`)) {
      logout();
      navigate("/"); // إعادة التوجيه للصفحة الرئيسية بعد تسجيل الخروج
    }
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };
  ///////////////////////////////////////////////////////

  return (
    ////////////////////////////////////////////////////////////////////////////
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 shadow-lg text-white">
      <div className="mx-auto py-4 flex justify-between items-center px-6 md:px-24">
        {/* /////////////////////////////////////////////////////// */}
        <h1 className="text-xl font-bold text-yellow-400 hover:scale-105 transition-transform duration-300">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Talabaty AI
          </Link>
        </h1>
        {/* /////////////////////////////////////////////////////// */}

        {/* /////////////////////////////////////////////////////// */}
        <ul className="hidden md:flex gap-6 items-center">
          {!user && (
            <>
              <li>
                <button
                  onClick={() => scrollToSection("menu")}
                  className="hover:text-yellow-400"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-yellow-400"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-yellow-400"
                >
                  Contact
                </button>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-white text-2xl hover:text-yellow-400"
                >
                  <FaUserCircle />
                </Link>
              </li>
            </>
          )}

          {user && (
            <>
              <li className="text-white font-semibold">أهلا {user.fullName}</li>
              <li>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-medium"
                >
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
        {/* /////////////////////////////////////////////////////// */}

        {/* /////////////////////////////////////////////////////// */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </div>
        {/* /////////////////////////////////////////////////////// */}

        {/* /////////////////////////////////////////////////////// */}
        {menuOpen && (
          <ul className="absolute top-full left-0 w-full bg-gray-900 flex flex-col items-center py-4 gap-4 md:hidden">
            {!user ? (
              <>
                <li>
                  <button onClick={() => scrollToSection("menu")}>Menu</button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("about")}>
                    About
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("contact")}>
                    Contact
                  </button>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="text-2xl"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FaUserCircle />
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="text-white font-semibold">
                  أهلا {user.fullName}
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded font-medium"
                  >
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        )}
        {/* /////////////////////////////////////////////////////// */}
      </div>
    </nav>
    ////////////////////////////////////////////////////////////////////////////
  );
}
