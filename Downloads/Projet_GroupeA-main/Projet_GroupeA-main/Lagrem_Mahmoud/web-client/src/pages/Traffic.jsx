import { useEffect, useState } from "react";
import api from "../api/gateway";
import Loader from "../components/Loader";
import "../styles/Traffic.css";

export default function Traffic() {
  const [traffic, setTraffic] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTraffic = async () => {
      try {
        const res = await api.get("/api/mobility/traffic");
        setTraffic(res.data);
        setError(null);
      } catch (err) {
        console.error("Traffic fetch error:", err);
        setError("Impossible de récupérer le trafic");
        setTraffic(null);
      }
    };

    fetchTraffic();
    const interval = setInterval(fetchTraffic, 10000); // Actualisation toutes les 10s
    return () => clearInterval(interval);
  }, []);

  if (!traffic && !error) return <Loader />;

  return (
    <div className="traffic-container">
      <div className="traffic-header">
        <h1 className="traffic-title">🚦 État du trafic urbain</h1>
        <span className="traffic-live">En direct</span>
      </div>

      {error && (
        <div className="traffic-error">
          <p>⚠️ {error}</p>
        </div>
      )}

      {traffic && (
        <div className="traffic-cards">
          {Object.entries(traffic).map(([lineName, info]) => (
            <div
              key={lineName}
              className={`traffic-card traffic-card--${info.status}`}
            >
              <h2 className="traffic-card-title">{lineName}</h2>
              <p className="traffic-status">
                {info.status === "ok"
                  ? "Normal"
                  : info.status === "retard"
                  ? "Retard"
                  : "Problème"}
              </p>
              <p className="traffic-delay">Délai : {info.delayMinutes} min</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
