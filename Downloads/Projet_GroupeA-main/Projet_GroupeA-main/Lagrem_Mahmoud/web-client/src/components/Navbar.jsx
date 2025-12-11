"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import "../styles/Navbar.css"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const menuItems = [
    { path: "/", label: "Tableau de Bord", icon: "📊" },
    { path: "/mobility", label: "Mobilité", icon: "🚗" },
    { path: "/air", label: "Qualité d'air", icon: "💨" },
    { path: "/traffic", label: "Trafic", icon: "🚦" },
    { path: "/plan", label: "Planifier", icon: "📍" },
    { path: "/emergency", label: "Urgences", icon: "🚨" },
  ]

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="logo-icon">🏙️</span>
            <span className="logo-text">Smart City</span>
            <span className="logo-badge">Platform</span>
          </Link>

          {/* Hamburger Menu */}
          <button
            className={`hamburger ${isMenuOpen ? "active" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation Links */}
          <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            {menuItems.map((item) => (
              <li key={item.path} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${isActive(item.path) ? "active" : ""}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Section */}
          <div className="navbar-right">
            <div className="status-indicator">
              <span className="status-dot"></span>
              <span className="status-text">En ligne</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isMenuOpen && <div className="navbar-overlay" onClick={() => setIsMenuOpen(false)}></div>}
    </>
  )
}
