import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "multimedia", label: "Multimedia" },
    { id: "hobbies", label: "Hobbies" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[9999] transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-red-900/50 shadow-[0_0_20px_rgba(255,0,0,0.3)]"
          : "bg-black/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 py-4">

        {/* ✅ Portfolio Name (Clickable to Home Section) */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={600}
          offset={-80}
          className="text-2xl font-bold text-white hover:text-red-500 cursor-pointer tracking-wide mb-3 md:mb-0"
        >
          CJSG Portfolio
        </ScrollLink>

        {/* ✅ Navigation Links */}
        <ul className="flex space-x-6 md:space-x-8 text-sm md:text-base relative text-white">
          {navItems.map((item) => (
            <li key={item.id} className="relative group">
              <ScrollLink
                to={item.id}
                spy={true}
                smooth={true}
                duration={600}
                offset={-80}
                onSetActive={() => setActiveSection(item.id)}
                className={`cursor-pointer transition-all duration-300 relative pb-1 ${
                  activeSection === item.id
                    ? "text-red-500 font-semibold"
                    : "text-gray-300 hover:text-red-400"
                }`}
              >
                {item.label}
                {/* Underline Glow Animation */}
                <span
                  className={`absolute left-0 bottom-0 h-[2px] bg-red-500 rounded-full transition-all duration-500 ease-out ${
                    activeSection === item.id
                      ? "w-full shadow-[0_0_8px_#ff0000,0_0_15px_#ff0000]"
                      : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </ScrollLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
