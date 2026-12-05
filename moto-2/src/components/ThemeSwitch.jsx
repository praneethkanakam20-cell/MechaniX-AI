import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeSwitch() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-switch-btn"
      title={`Switch to ${isDark ? "Light" : "Dark"} Mode`}
      aria-label="Toggle Theme"
    >
      <div className={`theme-switch-icon ${isDark ? "dark" : "light"}`}>
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </div>
      <span className="theme-switch-label">{isDark ? "DARK" : "LIGHT"}</span>
    </button>
  );
}
