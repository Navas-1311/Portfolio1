"use client";

import { useState } from "react";

export default function ResumeModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleDownload = () => {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      alert("Please enter a valid email");
      return;
    }

    window.open("/resume.pdf", "_blank");

    setName("");
    setEmail("");
    setOpen(false);
  };

  return (
    <>
      {/* Resume Button */}
      <button
        onClick={() => setOpen(true)}
        className="
          bg-gradient-to-r
          from-purple-600
          to-pink-600
          px-6
          py-3
          rounded-xl
          text-white
          font-semibold
          hover:scale-105
          transition-all
        "
      >
        Download Resume
      </button>

      {/* Popup */}
      {open && (
        <div
          className="
            fixed
            inset-0
            bg-black/70
            flex
            items-center
            justify-center
            z-50
          "
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              relative
              bg-zinc-900
              p-6
              rounded-2xl
              w-[350px]
              border
              border-zinc-700
            "
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="
                absolute
                top-3
                right-4
                text-xl
                text-zinc-400
                hover:text-white
              "
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-4">
              Download Resume
            </h2>

            <p className="text-zinc-400 mb-4">
              Enter your details to continue.
            </p>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full
                p-3
                rounded-lg
                bg-zinc-800
                mb-3
                outline-none
              "
            />

            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                p-3
                rounded-lg
                bg-zinc-800
                mb-4
                outline-none
              "
            />

            <button
              onClick={handleDownload}
              className="
                w-full
                bg-purple-600
                p-3
                rounded-lg
                font-semibold
                hover:bg-purple-500
                transition-all
              "
            >
              Download
            </button>
          </div>
        </div>
      )}
    </>
  );
}