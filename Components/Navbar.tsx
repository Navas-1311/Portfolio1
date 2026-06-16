"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "about",
    "projects",
    "skills",
    "experience",
    "contact",
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-zinc-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">

        <h1 className="font-bold text-xl">
          NAVAS 
        </h1>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="capitalize hover:text-purple-400"
            >
              {link}
            </a>
          ))}
        </div>

      </div>

      {open && (
        <div className="md:hidden p-5 flex flex-col gap-4">

          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}

        </div>
      )}
    </nav>
  );
}