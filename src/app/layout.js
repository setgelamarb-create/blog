"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";

export default function RootLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const pathname = usePathname();

  const siteName = "THE BLOG";

  // Theme солих логик
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <html lang="mn" data-theme={theme} className="overflow-x-hidden">
      <body
        className={`${
          theme === "dark"
            ? "bg-[#0b0f19] text-white"
            : "bg-white text-gray-900"
        } min-h-screen w-full max-w-full overflow-x-hidden flex flex-col font-sans transition-colors duration-300`}
      >
        {/* Header / Navbar */}
        <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 flex justify-between items-center relative z-50">
          {/* Сайт нэр */}
          <Link href="/" className="font-bold text-lg tracking-wide truncate">
            {siteName}
          </Link>

          {/* 1. КОМПЬЮТЕР ДЭЭРХ МЕНЮ */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {[
              { name: "Blog", path: "/" },
              { name: "Projects", path: "/projects" },
              { name: "About", path: "/about" },
              { name: "Newsletter", path: "/newsletter" },
            ].map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`relative py-1 transition-colors hover:opacity-100 ${
                    isActive ? "opacity-100 font-semibold" : "opacity-70"
                  }`}
                >
                  {item.name}
                  {/* Идэвхтэй хуудас дээр гарч ирэх доод зураас */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-current rounded-full"></span>
                  )}
                </Link>
              );
            })}

            {/* Сар / Нарны зурагтай Dark/Light mode солих товчлуур */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-gray-700 hover:bg-gray-800 transition flex items-center justify-center w-9 h-9"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-yellow-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-orange-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              )}
            </button>
          </nav>

          {/* 2. ГАР УТАС ДЭЭРХ HAMBURGER МЕНЮ */}
          <div className="flex md:hidden items-center gap-3 relative shrink-0">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-gray-700 flex items-center justify-center w-8 h-8 shrink-0"
              aria-label="Toggle Theme Mobile"
            >
              {theme === "dark" ? "🌙" : "☀️"}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg focus:outline-none shrink-0"
              aria-label="Toggle Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>

            {/* Mobile Dropdown */}
            {isOpen && (
              <ul
                className={`absolute right-0 top-12 p-4 border rounded-xl w-48 shadow-2xl flex flex-col gap-3 text-sm font-medium z-50 ${
                  theme === "dark"
                    ? "bg-[#121826] border-gray-800 text-white"
                    : "bg-white border-gray-200 text-gray-900"
                }`}
                onClick={() => setIsOpen(false)}
              >
                <li>
                  <Link href="/" className="block hover:text-indigo-400">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="block hover:text-indigo-400">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="block hover:text-indigo-400">
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/newsletter"
                    className="block hover:text-indigo-400"
                  >
                    Newsletter
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow w-full max-w-full overflow-x-hidden">
          {children}
        </main>

        {/* Footer */}
        <footer
          className={`w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 text-sm flex flex-col md:flex-row justify-between items-center gap-4 border-t mt-20 ${
            theme === "dark"
              ? "border-gray-800 text-gray-400"
              : "border-gray-200 text-gray-600"
          }`}
        >
          <p>© 2026 {siteName}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:underline">
              Twitter
            </a>
            <a href="#" className="hover:underline">
              LinkedIn
            </a>
            <a href="#" className="hover:underline">
              Email
            </a>
            <a href="#" className="hover:underline">
              RSS feed
            </a>
            <a href="#" className="hover:underline">
              Add to Feedly
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}