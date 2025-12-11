import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import TransportPage from './pages/TransportPage'
import AirQualityPage from './pages/AirQualityPage'
import EmergencyPage from './pages/EmergencyPage'
import TripPlanner from './pages/TripPlanner'

export default function App(){
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transport" element={<TransportPage />} />
        <Route path="/air" element={<AirQualityPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/trip" element={<TripPlanner />} />
      </Routes>
    </div>
  )
}
