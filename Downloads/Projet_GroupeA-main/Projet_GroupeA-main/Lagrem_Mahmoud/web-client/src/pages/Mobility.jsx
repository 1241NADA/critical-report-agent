"use client"

import { useEffect, useState } from "react"
import api from "../api/gateway"
import Loader from "../components/Loader"
import Card from "../components/Card"
import "../styles/Mobility.css"

export default function Mobility() {
  const [lines, setLines] = useState([])
  const [selectedLine, setSelectedLine] = useState(null)
  const [schedule, setSchedule] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const fetchLines = async () => {
      try {
        setLoading(true)
        const res = await api.get("/api/mobility/lines")
        setLines(res.data || [])
      } catch (err) {
        console.error(err)
        setError("Impossible de contacter le service REST Mobility")
      } finally {
        setLoading(false)
      }
    }

    fetchLines()
  }, [])

  const fetchSchedule = async (lineId) => {
    try {
      setSchedule([])
      const res = await api.get(`/api/mobility/lines/${lineId}/schedule`)
      setSchedule(res.data.nextDepartures || [])
    } catch (err) {
      console.error(err)
      setSchedule([])
    }
  }

  const handleSelectLine = (line) => {
    setSelectedLine(line)
    fetchSchedule(line.id)
  }

  if (loading) return <Loader />

  if (error)
    return (
      <div className="mobility-container">
        <div className="error-banner">
          <p>⚠️ {error}</p>
        </div>
      </div>
    )

  return (
    <div className="mobility-container">
      {/* Header */}
      <div className="mobility-header">
        <div>
          <h1 className="mobility-header__title">🚌 Réseau de Mobilité Urbaine</h1>
          <p className="mobility-header__subtitle">Consultez les lignes et leurs horaires</p>
        </div>

        <div className="mobility-header__live-badge">
          <span className="live-indicator"></span>
          En direct
        </div>
      </div>

      {/* Summary */}
      <div className="mobility-summary">
        <Card title="Nombre total de lignes" metric={lines.length} icon="🛣️">
          <p className="card-description">Lignes enregistrées</p>
        </Card>
      </div>

      {/* Main content */}
      <div className="mobility-content">
        {/* Lines Panel */}
        <div className="lines-panel">
          <div className="lines-header">
            <div className="lines-header__title-group">
              <h2>Lignes de Transport</h2>
              <span className="lines-count">{lines.length}</span>
            </div>
          </div>

          <div className="lines-grid">
            {lines
              .map((line) => (
                <div
                  key={line.id}
                  className={`line-card ${selectedLine?.id === line.id ? "active" : ""}`}
                  onClick={() => handleSelectLine(line)}
                >
                  <div className="line-card__number">{line.id}</div>
                  <div className="line-card__info">
                    <h3>{line.name}</h3>
                    <p className="line-card__route">
                      {line.stops.join(" → ")}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Detail panel */}
        {selectedLine && (
          <div className="detail-panel">
            <div className="detail-header">
              <div className="detail-header__title-group">
                <h2>Ligne {selectedLine.id}</h2>
                <span className="detail-status detail-status--normal">Info</span>
              </div>

              <button className="close-btn" onClick={() => setSelectedLine(null)}>
                ✕
              </button>
            </div>

            <div className="detail-content">
              {/* Stops */}
              <div className="detail-section">
                <h3>Arrêts</h3>
                <ul className="stop-list">
                  {selectedLine.stops.map((stop, i) => (
                    <li key={i} className="stop-item">
                      🚏 {stop}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Schedule */}
              <div className="detail-section">
                <h3>Prochains départs</h3>
                {schedule.length > 0 ? (
                  <ul className="schedule-list">
                    {schedule.map((s, i) => (
                      <li key={i} className="schedule-item">
                        <strong>{s.time}</strong> → {s.destination}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="no-data">Aucun horaire disponible</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
