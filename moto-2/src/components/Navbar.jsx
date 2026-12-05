import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Globe, Menu, X, Shield, Cpu, Activity, History as HistoryIcon, Layers } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";

export default function Navbar({ onOpenSearch }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("ENG");

  const navLinks = [
    { label: "VEHICLE", path: "/vehicle", icon: Layers },
    { label: "DIAGNOSE", path: "/diagnose", icon: Cpu },
    { label: "DIGITAL TWIN", path: "/digital-twin", icon: Shield },
    { label: "CAR HEALTH", path: "/health", icon: Activity },
    { label: "HISTORY", path: "/history", icon: HistoryIcon }
  ];

  const cycleLang = () => {
    const langs = ["ENG", "DEU", "JPN"];
    const idx = langs.indexOf(currentLang);
    setCurrentLang(langs[(idx + 1) % langs.length]);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Brand / Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-badge-icon">
            <span className="brand-dot" />
          </div>
          <div className="brand-text-block">
            <span className="brand-title">AUTODIAG</span>
            <span className="brand-subtitle">VEHICLE INTELLIGENCE</span>
          </div>
        </Link>

        {/* Center Navigation Links */}
        <nav className="navbar-links">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link-item ${isActive ? "active" : ""}`}
              >
                <span className="nav-link-text">{link.label}</span>
                {isActive && <span className="nav-link-indicator" />}
              </Link>
            );
          })}
        </nav>

        {/* Right side controls */}
        <div className="navbar-actions">
          {/* Language Toggle */}
          <button
            onClick={cycleLang}
            className="navbar-action-btn lang-btn"
            title="Switch Language"
          >
            <Globe size={14} className="action-icon" />
            <span className="action-text">{currentLang}</span>
          </button>

          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="navbar-action-btn search-btn"
            title="Search Diagnostics & Systems (Ctrl+K)"
          >
            <Search size={14} className="action-icon" />
            <span className="action-text">SEARCH</span>
          </button>

          {/* Dark / Light Mode Switch */}
          <ThemeSwitch />

          {/* Mobile Menu Toggle */}
          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-inner">
            <div className="mobile-menu-header">
              <span className="mobile-menu-title">NAVIGATION</span>
              <button
                className="mobile-close-btn"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="mobile-links-list">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`mobile-link-item ${isActive ? "active" : ""}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Icon size={16} className="mobile-link-icon" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
            <div className="mobile-menu-footer">
              <div className="mobile-meta">
                <span>SYSTEM VERSION 2.4.0</span>
                <span>STATUS: ONLINE</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
