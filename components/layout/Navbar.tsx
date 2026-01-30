"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Titles from "./Titles";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <nav className="w-full border-b p-4 flex items-center justify-between sticky top-0 z-20">
        
        <div className="flex items-center gap-8">
          <a href="/" className="text-lg font-semibold cursor-pointer">Welcome!</a>

          <div className="hidden md:flex gap-6 items-center">
            <a href="/projects" className="giggle transition-all duration-200 hover:text-green-500 hover:underline">Projects</a>
            <a href="/about" className="giggle transition-all duration-200 hover:text-green-500 hover:underline">About Me</a>
            <a href="/contact" className="giggle transition-all duration-200 hover:text-green-500 hover:underline">Contact</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          
          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setOpen(!open)} className="text-2xl">
              ☰
            </button>
            <ThemeToggle />
          </div>

          <div className="hidden md:block">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div
        className={`
          overflow-hidden transition-all duration-300 md:hidden
          bg-white dark:bg-black border-b
          ${open ? "max-h-80 py-4" : "max-h-0 py-0"}
        `}
      >
        <div className="flex flex-col gap-4 px-6">
          <a href="/" className="hover:underline">Home</a>
          <a href="/projects" className="hover:underline">Projects</a>
          <a href="/blog" className="hover:underline">Blog</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </div>
      </div>
    </div>
  );
}
