// Header.jsx
import React from "react";
import { Link, useNavigate, NavLink, useLocation } from "react-router-dom";
import LoginModal from "../Models/LoginModal.jsx";
import RegisterModal from "../Models/RegisterModal.jsx";
import LogoutButton from "../Auth/LogoutButton.jsx";

export default function Header({
  isLoggedIn,
  setIsLoggedIn,
  showLogin,
  setShowLogin,
  showRegister,
  setShowRegister,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleProtectedNav = (path) => {
    if (!isLoggedIn) {
      setShowLogin(true);
    } else {
      navigate(path);
    }
  };

  const activeClass = (matchPath) =>
    location.pathname === matchPath ? "text-orange-700" : "text-gray-700";

  return (
    <>
      <header className="shadow sticky z-50 top-0 bg-white">
        <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
          <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
            <Link to="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold tracking-tight">
                <span className="text-orange-600">Pro</span>
                <span className="text-gray-800">Sync</span>
              </div>
            </Link>

            <div className="flex items-center lg:order-2">
              {!isLoggedIn ? (
                <>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2"
                  >
                    Log in
                  </button>
                  <button
                    onClick={() => setShowRegister(true)}
                    className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2"
                  >
                    Register
                  </button>
                </>
              ) : (
                <LogoutButton onLogout={() => setIsLoggedIn(false)} />
              )}
            </div>

            <div
              className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
              id="mobile-menu-2"
            >
              <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                <li>
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `block py-2 pr-4 pl-3 duration-200 hover:text-orange-700 ${
                        isActive ? "text-orange-700" : "text-gray-700"
                      }`
                    }
                  >
                    Home
                  </NavLink>
                </li>
                <li>
                  <button
                    onClick={() => handleProtectedNav("/about")}
                    className={`block py-2 pr-4 pl-3 duration-200 hover:text-orange-700 ${activeClass(
                      "/about"
                    )}`}
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleProtectedNav("/contact")}
                    className={`block py-2 pr-4 pl-3 duration-200 hover:text-orange-700 ${activeClass(
                      "/contact"
                    )}`}
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleProtectedNav("/github")}
                    className={`block py-2 pr-4 pl-3 duration-200 hover:text-orange-700 ${activeClass(
                      "/github"
                    )}`}
                  >
                    Github
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleProtectedNav("/linkedin")}
                    className={`block py-2 pr-4 pl-3 duration-200 hover:text-orange-700 ${activeClass(
                      "/linkedin"
                    )}`}
                  >
                    Linkedin
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>

      {/* Login Modal with Register redirect */}
      <LoginModal
        show={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={() => setIsLoggedIn(true)}
        setShowRegister={setShowRegister}
      />

      {/* Register Modal */}
      <RegisterModal show={showRegister} onClose={() => setShowRegister(false)} />
    </>
  );
}
