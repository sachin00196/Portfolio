import { useState, useEffect } from "react";
import port from "../assets/port.png";
import {
  Menu,
  X,
  Sun,
  Moon,
  Home,
  User,
  Cpu,
  FolderKanban,
  Mail,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80; // adjust according to your navbar height
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItemClass =
    "flex items-center gap-2 cursor-pointer hover:text-cyan-400 transition-colors";

  return (
    <nav className="fixed w-full z-50 bg-black/30 dark:bg-black/40 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Left - Logo */}
        <div className="flex items-center gap-3">
          <img className="w-10 h-10 rounded" src={port} alt="logo" />
          <h1 className="text-xl font-bold text-black dark:text-white">
            Portfolio
          </h1>
        </div>

        {/* Right - Nav + Theme (desktop) */}
        <div className="hidden md:flex items-center gap-10">
          {/* Navigation links */}
          <ul className="flex items-center gap-8 text-black dark:text-white font-medium">
            <li onClick={() => scrollToSection("home")} className={navItemClass}>
              <Home size={18} /> Home
            </li>
            <li onClick={() => scrollToSection("about")} className={navItemClass}>
              <User size={18} /> About
            </li>
            <li onClick={() => scrollToSection("skills")} className={navItemClass}>
              <Cpu size={18} /> Skill
            </li>
            <li onClick={() => scrollToSection("projects")} className={navItemClass}>
              <FolderKanban size={18} /> Projects
            </li>
            <li onClick={() => scrollToSection("contact")} className={navItemClass}>
              <Mail size={18} /> Contact
            </li>
          </ul>

          {/* Theme toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-black dark:text-white hover:text-yellow-400 transition-colors p-1"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden text-black dark:text-white">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 dark:bg-black/95 border-t border-white/10">
          <div className="flex flex-col items-center gap-6 py-8 text-lg font-medium text-black dark:text-white">
            <div onClick={() => scrollToSection("home")} className={navItemClass}>
              <Home size={20} /> Home
            </div>
            <div onClick={() => scrollToSection("about")} className={navItemClass}>
              <User size={20} /> About
            </div>
            <div onClick={() => scrollToSection("projects")} className={navItemClass}>
              <FolderKanban size={20} /> Projects
            </div>
            <div onClick={() => scrollToSection("contact")} className={navItemClass}>
              <Mail size={20} /> Contact
            </div>

            {/* Theme toggle in mobile menu */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-3 text-black dark:text-white hover:text-yellow-400 transition-colors mt-4"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
