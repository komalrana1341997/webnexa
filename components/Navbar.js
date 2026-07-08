"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  // 🔥 Scroll + Scroll Spy
  useEffect(() => {
    const sections = ["home", "work", "services", "contact"];

    const handleScroll = () => {
      // navbar background change
      setScrolled(window.scrollY > 20);

      // scroll spy logic
      let current = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 150 && rect.bottom >= 150) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      
      {/* Glass Background */}
      <div
        className={`backdrop-blur-md border-b transition-all duration-300 ${
          scrolled
            ? "bg-black/80 border-white/10 shadow-lg py-3"
            : "bg-white/5 border-white/10 py-4"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-16 flex items-center justify-between">
          
          {/* LOGO */}
          <h1 className="text-2xl font-bold tracking-wide">
            Komal.<span className="text-purple-400">dev</span>
          </h1>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center gap-8 text-sm">

            <a
              href="#home"
              className={`transition ${
                active === "home" ? "text-white" : "text-gray-400"
              }`}
            >
              Home
            </a>

            <a
              href="#work"
              className={`transition ${
                active === "work" ? "text-white" : "text-gray-400"
              }`}
            >
              Work
            </a>

            <a
              href="#services"
              className={`transition ${
                active === "services" ? "text-white" : "text-gray-400"
              }`}
            >
              Services
            </a>

            <a
              href="#contact"
              className={`transition ${
                active === "contact" ? "text-white" : "text-gray-400"
              }`}
            >
              Contact
            </a>

          </nav>

          {/* CTA BUTTON */}
          <div className="hidden md:block">
            <button  className="px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg text-sm font-medium hover:scale-105 transition">
             <a href="#contact"> Hire Us</a>
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white"
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-lg border-b border-white/10">
          <div className="flex flex-col items-center gap-6 py-6 text-gray-300">

            <a href="#home">Home</a>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>

            <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
              Hire Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}