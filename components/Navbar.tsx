"use client";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 
    bg-white dark:bg-zinc-900 
    shadow-md transition-colors duration-500">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400 
      cursor-pointer transition duration-300 hover:scale-105">
        ViSolutionz
      </h1>

      {/* Menu */}
      <div className="flex gap-8 items-center text-gray-700 dark:text-gray-300 font-medium">

        <a
          href="#services"
          className="hover:text-blue-600 dark:hover:text-blue-400 
          transition duration-300 hover:scale-105"
        >
          Services
        </a>

        <a
          href="#about"
          className="hover:text-blue-600 dark:hover:text-blue-400 
          transition duration-300 hover:scale-105"
        >
          About
        </a>

        <a
          href="#contact"
          className="hover:text-blue-600 dark:hover:text-blue-400 
          transition duration-300 hover:scale-105"
        >
          Contact
        </a>

        {/* Theme Toggle Button */}
        <ThemeToggle />

      </div>
    </nav>
  );
}
