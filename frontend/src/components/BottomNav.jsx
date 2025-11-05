import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import './BottomNav.css'

const BottomNav = () => {
  const location = useLocation()
  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
        <div className="nav-icon">🏠</div>
        <div className="nav-label">home</div>
      </Link>
      <Link to="/saved" className={`nav-item ${location.pathname === '/saved' ? 'active' : ''}`}>
        <div className="nav-icon">🔖</div>
        <div className="nav-label">saved</div>
      </Link>
    </nav>
  )
}

export default BottomNav
