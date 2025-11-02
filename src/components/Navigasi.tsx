"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.remove("dark");
  if (mode === "dark") root.classList.add("dark");
}

export default function Navigasi() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") as ThemeMode | null;
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
      applyTheme(storedTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const initial = prefersDark ? "dark" : "light";
      setTheme(initial);
      applyTheme(initial);
      localStorage.setItem("theme", initial);
    }
  }, []);

  const handleToggleTheme = () => {
    const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";
    const body = document.body;

    // Efek fade-out
    body.classList.add("fade-transition");

    setTimeout(() => {
      setTheme(nextTheme);
      applyTheme(nextTheme);
      localStorage.setItem("theme", nextTheme);
      body.classList.remove("fade-transition");
    }, 300);
  };

  return (
    <nav
      className={`navigasi p-1 flex items-center gap-x-0.5 rounded-full shadow-md fixed bottom-4 md:bottom-auto md:top-12 left-1/2 -translate-x-1/2 z-10 border transition-all duration-300
        ${theme === "light"
          ? "bg-[#1B4332] border-white/30 shadow-[0_0_10px_rgba(27,67,50,0.4)]"
          : "bg-[#FF7F11] border-white/20 shadow-[0_0_10px_rgba(255,127,17,0.4)]"}
      `}
    >
      <a href="#about" className="px-4 py-2 hover:opacity-80 transition font-medium">
        About
      </a>

      <a href="#projects" className="px-4 py-2 hover:opacity-80 transition font-medium">
        Projects
      </a>

      <a href="#contact" className="px-4 py-2 hover:opacity-80 transition font-medium">
        Contact
      </a>

      <div className="h-4 w-px bg-white/30 mx-1"></div>

      <button
        id="toggle-theme"
        type="button"
        onClick={handleToggleTheme}
        aria-label="Toggle theme"
        className="px-4 py-2 hover:opacity-80 transition"
      >
        {theme === "light" ? (
          // 🌙 icon saat mode light (klik = ubah ke dark)
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M18 5H22M20 3V7M20.985 12.486C20.8913 14.2221 20.2967 15.894 19.2731 17.2994C18.2495 18.7048 16.8407 19.7837 15.217 20.4055C13.5934 21.0274 11.8243 21.1656 10.1238 20.8035C8.42324 20.4414 6.86398 19.5945 5.63449 18.3652C4.40499 17.1358 3.55791 15.5766 3.19564 13.8761C2.83337 12.1756 2.97142 10.4065 3.5931 8.78282C4.21478 7.15909 5.29348 5.75019 6.6988 4.72644C8.10412 3.70268 9.77589 3.1079 11.512 3.014C11.917 2.992 12.129 3.474 11.914 3.817C11.1949 4.96755 10.887 6.32787 11.0405 7.67595C11.194 9.02403 11.7999 10.2803 12.7593 11.2397C13.7187 12.1991 14.975 12.805 16.3231 12.9585C17.6712 13.112 19.0315 12.8041 20.182 12.085C20.526 11.87 21.007 12.081 20.985 12.486Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          // ☀️ icon saat mode dark (klik = ubah ke light)
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2V4M12 20V22M4.93 4.93L6.34 6.34M17.66 17.66L19.07 19.07M2 12H4M20 12H22M6.34 17.66L4.93 19.07M19.07 4.93L17.66 6.34M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </nav>
  );
}
