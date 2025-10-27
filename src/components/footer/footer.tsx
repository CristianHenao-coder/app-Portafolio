"use client";


import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0c2415] text-[#e4efe2] py-6 flex flex-col items-center justify-center border-t border-[#3c5b48]/40">
      <p className="text-lg md:text-xl font-semibold tracking-wide">
        Gracias por estar aquí
      </p>

      <h3 className="text-3xl md:text-4xl font-extrabold text-[#e4efe2] mt-2">
        CRIS<span className="text-[#3c5b48]">-CODER</span>
      </h3>

      <p className="text-sm md:text-base text-[#b9c8bb] mt-2">
        Colombia • 2025
      </p>
    </footer>
  );
}
