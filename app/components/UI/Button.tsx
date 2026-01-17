"use client";

import { FaCalendarAlt, FaArrowDown } from "react-icons/fa";
import React from "react";

interface ButtonProps {
  type?: "primary";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ type, children }) => {
  const commonClasses =
    "flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-transform duration-300 ease-out";

  if (type === "primary") {
    return (
      <button className={`${commonClasses} font-extrabold text-xl bg-gradient-to-r from-emerald-300 to-emerald-600 hover:bg-emerald-400 text-black hover:scale-105 cursor-pointer`}>
        <FaCalendarAlt className="h-5 w-5" />
        {children}
      </button>
    );
  }

  return (
    <button className={`${commonClasses} font-extrabold text-xl border border-emerald-300 text-emerald-300 cursor-pointer`}>
      {children}
      <FaArrowDown className="h-5 w-5" />
    </button>
  );
};
