import React, { useState } from "react";
import nav from "../components css/Navbar.module.css";

function Navbar({ onNavigate }) {
  const [activeNav, setActiveNav] = useState("home");

  const navItems = [
    { id: "movies", label: "Movies", icon: "🎬" },
    { id: "series", label: "Series", icon: "📺" },
    { id: "music", label: "Music", icon: "🎵" },
    { id: "photos", label: "Photos", icon: "📸" },
    { id: "My List", label: "Personal", icon: "🏠" },
  ];

  const handleNavClick = (id) => {
    setActiveNav(id);
    onNavigate(id);
  };

  return (
    <nav className={nav.sidebar_nav}>
      <h2 className={nav.logo}>Daev Entertainment</h2>

      <ul>
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              className={`{nav.nav_item} ${activeNav === item.id ? "active" : ""}`}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
            >
              <span className={nav.nav_icon}>{item.icon}</span>
              <span className={nav.nav_label}>{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
