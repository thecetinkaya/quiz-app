import React from "react";
import logo from "../assets/logo.png";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/login");
  };

  return (
    <div className="w-full shadow-md bg-white rounded-b-2xl py-4">
      {/* İçerik container */}
      <div className="max-w-screen-xl mx-auto px-6 flex items-center justify-between">
        {/* Sol kısım - Logo ve Menü */}
        <div className="flex items-center gap-8">
          <Link to="/">
            <img
              src={logo}
              alt="logo"
              className="w-[100px] h-auto object-contain"
            />
          </Link>
          <ul className="flex gap-2 text-gray-700 font-medium text-lg">
            {["Home", "About", "Contact"].map((item) => (
              <li
                key={item}
                className="px-3 py-1 rounded-md hover:bg-purple-100 hover:text-purple-700 cursor-pointer transition"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Sağ kısım - Bildirim, Giriş/Üye Ol */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleClick}
            className="px-4 py-1 rounded-md bg-purple-100 text-purple-700 hover:bg-purple-200 transition font-medium"
          >
            Giriş Yap
          </button>

          <button className="px-4 py-1 rounded-md bg-purple-600 text-white hover:bg-purple-700 transition font-medium">
            Üye Ol
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
