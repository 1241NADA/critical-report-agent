import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Vehicles from './components/Vehicles'
import Traffic from './components/Traffic'
import Schedules from './components/Schedules'
import Citizens from './components/Citizens'
import Workflows from './components/Workflows'
import Demo from './components/Demo'
import AirQuality from './components/AirQuality'
import Alerts from './components/Alerts'
import { Bus, Activity, Calendar, Users, Workflow, LayoutDashboard, Zap, Cloud, ShieldAlert } from 'lucide-react'

function Navigation() {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/vehicles', label: 'Vehicles', icon: Bus },
    { path: '/traffic', label: 'Traffic', icon: Activity },
    { path: '/schedules', label: 'Schedules', icon: Calendar },
    { path: '/citizens', label: 'Citizens', icon: Users },
    { path: '/air-quality', label: 'Air Quality', icon: Cloud },
    { path: '/alerts', label: 'Alerts', icon: ShieldAlert },
    { path: '/workflows', label: 'Workflows', icon: Workflow },
    { path: '/demo', label: 'Demo', icon: Zap },
  ]
  
  return (
    <div className="nav">
      {navItems.map(item => {
        const Icon = item.icon
        return (
          <Link 
            key={item.path}
            to={item.path}
            className={`nav-button ${location.pathname === item.path ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
          >
            <Icon size={16} />
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}

function App() {
  return (
    <Router>
      <div className="container">
        <div className="header">
          <h1>🌆 Smart City Platform</h1>
          <p>Real-time city management and monitoring dashboard</p>
          <Navigation />
        </div>
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/traffic" element={<Traffic />} />
          <Route path="/schedules" element={<Schedules />} />
          <Route path="/citizens" element={<Citizens />} />
          <Route path="/air-quality" element={<AirQuality />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/workflows" element={<Workflows />} />
          <Route path="/demo" element={<Demo />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
