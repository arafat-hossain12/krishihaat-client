"use client";

import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "krishihaat-dark");
  }, []);

  const toggle = () => {
    const next = dark ? "krishihaat" : "krishihaat-dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("kh-theme", next); } catch {}
    setDark(!dark);
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-circle btn-sm" aria-label="Toggle dark mode">
      {dark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
    </button>
  );
}
