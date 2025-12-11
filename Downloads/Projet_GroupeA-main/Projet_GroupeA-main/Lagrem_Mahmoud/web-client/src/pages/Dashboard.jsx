"use client"

import { useState, useEffect } from "react"
import Card from "../components/Card"
import "../styles/Dashboard.css"

export default function Dashboard() {
  const [data, setData] = useState({
    mobility: { vehicles: 2847, trend: 3 },
    airQuality: { aqi: 65, trend: -2 },
    traffic: { congestion: 34, trend: 1 },
    emergencies: { incidents: 12, trend: -5 },
  })

  // Simulation de mise à jour en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        mobility: { vehicles: Math.floor(Math.random() * 4000), trend: Math.random() > 0.5 ? 2 : -2 },
        airQuality: { aqi: Math.floor(Math.random() * 100), trend: Math.random() > 0.5 ? 1 : -1 },
        traffic: { congestion: Math.floor(Math.random() * 80), trend: Math.random() > 0.5 ? 1 : -2 },
        emergencies: { incidents: Math.floor(Math.random() * 20), trend: Math.random() > 0.5 ? -1 : 1 },
      }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h1 className="dashboard__title">Tableau de Bord Urbain</h1>
        <p className="dashboard__subtitle">Suivi en temps réel des services de la ville</p>
      </div>

      <div className="dashboard__grid">
        <Card
          title="Mobilité"
          icon="🚗"
          metric={data.mobility.vehicles.toLocaleString()}
          trend={data.mobility.trend}
          status="active"
        >
          <p>Véhicules actifs sur le réseau</p>
          <div className="card__stat">
            <span className="stat-label">Vitesse moyenne</span>
            <span className="stat-value">42 km/h</span>
          </div>
        </Card>

        <Card
          title="Qualité de l'air"
          icon="🌍"
          metric={data.airQuality.aqi}
          trend={data.airQuality.trend}
          status={data.airQuality.aqi > 70 ? "warning" : "normal"}
        >
          <p>Indice de qualité actuel</p>
          <div className="card__stat">
            <span className="stat-label">PM 2.5</span>
            <span className="stat-value">{Math.floor(Math.random() * 50)} µg/m³</span>
          </div>
        </Card>

        <Card
          title="Trafic"
          icon="🚦"
          metric={`${data.traffic.congestion}%`}
          trend={data.traffic.trend}
          status={data.traffic.congestion > 50 ? "alert" : "normal"}
        >
          <p>Taux de congestion</p>
          <div className="card__stat">
            <span className="stat-label">Route critique</span>
            <span className="stat-value">A4 - Centre Ville</span>
          </div>
        </Card>

        <Card
          title="Urgences"
          icon="🚨"
          metric={data.emergencies.incidents}
          trend={data.emergencies.trend}
          status={data.emergencies.incidents > 15 ? "critical" : "normal"}
        >
          <p>Incidents signalés</p>
          <div className="card__stat">
            <span className="stat-label">Temps réponse</span>
            <span className="stat-value">4.2 min</span>
          </div>
        </Card>
      </div>
    </div>
  )
}
