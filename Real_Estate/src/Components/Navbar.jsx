import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'; // Updated to use `react-router-dom` (not `react-router`)
import { GiHamburgerMenu } from "react-icons/gi";
import About from './About';
import Home from './Home';

function Navbar() {
  const [toggle, setToggle] = useState(false);

  const handleChange = () => {
    setToggle(!toggle); // Toggle the menu state
  };

  return (
    <div className="w-full text-blue-950 font-bold">
      <div className="container mx-auto flex items-center justify-between py-4 px-6 md:px-20 lg:px-32 bg-transparent">
        {/* Logo */}
        <img src="/logo.webp" alt="Logo" className="w-20" />

        {/* Desktop Navbar */}
        <ul className="hidden sm:flex items-center justify-around w-[350px]">
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/" className={({ isActive }) => isActive ? 'border-b-2 border-red-400' : ''}> Home</NavLink>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/About" className={({ isActive }) => isActive ? 'border-b-2 border-red-400' : ''}> About</NavLink>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/Projects" className={({ isActive }) => isActive ? 'border-b-2 border-red-400' : ''}> Projects</NavLink>
          </li>
          
        </ul>

        {/* SignUp Button */}
        <button className="hidden sm:block bg-white px-8 py-2 rounded-full">SignUp</button>

        {/* Hamburger Button */}
        <button onClick={handleChange} className="sm:hidden text-white text-2xl">
          <GiHamburgerMenu />
        </button>
      </div>

      {/* Mobile Navbar - Visible when `toggle` is true */}
      <div className={`sm:hidden ${toggle ? 'block' : 'hidden'}  relative `}>
        <ul className="flex flex-col items-center space-y-4 py-4 bg-gray-800 rounded-2xl text-white w-[200px] absolute right-4 h-[180px]">
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/" className={({ isActive }) => isActive ? 'border border-white px-2 py-1 rounded-2xl' : ''}> Home</NavLink>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/About" className={({ isActive }) => isActive ? 'border border-white px-2 py-1 rounded-2xl': ''}> About</NavLink>
          </li>
          <li className="cursor-pointer hover:text-gray-400">
            <NavLink to="/Projects" className={({ isActive }) => isActive ? 'border border-white px-2 py-1 rounded-2xl' : ''}> Projects</NavLink>
          </li>
          
        </ul>
       
      </div>
     
    </div>
  );
}

export default Navbar;
