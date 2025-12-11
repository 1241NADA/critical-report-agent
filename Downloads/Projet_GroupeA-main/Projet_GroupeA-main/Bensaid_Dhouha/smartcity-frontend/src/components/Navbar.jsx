import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar(){
  return (
    <nav className="navbar">
      <NavLink to="/" className={({isActive})=> isActive ? 'nav-link active':'nav-link'} end>Dashboard</NavLink>
      <NavLink to="/transport" className={({isActive})=> isActive ? 'nav-link active':'nav-link'}>Mobilité</NavLink>
      <NavLink to="/air" className={({isActive})=> isActive ? 'nav-link active':'nav-link'}>Qualité d'air</NavLink>
      <NavLink to="/emergency" className={({isActive})=> isActive ? 'nav-link active':'nav-link'}>Urgences</NavLink>
      <NavLink to="/trip" className={({isActive})=> isActive ? 'nav-link active':'nav-link'}>Planifier un trajet</NavLink>
    </nav>
  )
}
