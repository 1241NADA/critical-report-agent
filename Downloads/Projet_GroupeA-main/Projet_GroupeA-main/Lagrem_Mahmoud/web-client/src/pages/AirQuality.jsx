import { useEffect, useState } from "react";
import api from "../api/gateway";
import Loader from "../components/Loader";
import "../styles/AirQuality.css";

export default function AirQuality() {
  const [aqiData, setAqiData] = useState(null);
  const [pollutants, setPollutants] = useState(null);
  const [compareResult, setCompareResult] = useState(null);
  const [selectedZone, setSelectedZone] = useState("CentreVille");
  const [zoneA, setZoneA] = useState("CentreVille");
  const [zoneB, setZoneB] = useState("Nord");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger AQI et Pollutants
  const fetchAirQuality = async (zone) => {
    try {
      setLoading(true);
      setError(null);

      const aqiRes = await api.get(`/airquality?zone=${zone}`);
      setAqiData(aqiRes.data);

      const pollutantsRes = await api.get("/airquality/pollutants");
      setPollutants(pollutantsRes.data);

      setLoading(false);
    } catch (err) {
      console.error("Erreur AirQuality:", err);
      setError("Impossible de récupérer les données de qualité de l'air");
      setLoading(false);
    }
  };

  // Comparer deux zones
  const compareZones = async () => {
    try {
      const res = await api.get(`/airquality/compare?zoneA=${zoneA}&zoneB=${zoneB}`);
      setCompareResult(res.data);
    } catch (err) {
      console.error("Erreur compareZones:", err);
      setCompareResult({ betterZone: "Erreur" });
    }
  };

  useEffect(() => {
    fetchAirQuality(selectedZone);
  }, [selectedZone]);

  if (loading) return <Loader />;

  return (
    <div className="airquality-container">
      <div className="airquality-header">
        <h1>🌬️ Qualité de l'air</h1>
        <span className="airquality-live">En direct</span>
      </div>

      {error && <div className="airquality-error">{error}</div>}

      {/* Sélection de zone */}
      <div className="zone-select">
        <label>Zone :</label>
        <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}>
          <option value="CentreVille">CentreVille</option>
          <option value="Nord">Nord</option>
          <option value="Sud">Sud</option>
          <option value="Est">Est</option>
          <option value="Ouest">Ouest</option>
        </select>
      </div>

      {/* Carte AQI */}
      {aqiData && (
        <div className="aqi-card">
          <h2>AQI - {selectedZone}</h2>
          <p>{aqiData.aqi}</p>
        </div>
      )}

      {/* Carte Polluants */}
      {pollutants && (
        <div className="pollutants-card">
          <h2>Polluants</h2>
          <ul>
            <li>CO2: {pollutants.CO2} ppm</li>
            <li>NO2: {pollutants.NO2} ppb</li>
            <li>O3: {pollutants.O3} ppb</li>
            <li>PM2.5: {pollutants.PM25} µg/m³</li>
          </ul>
        </div>
      )}

      {/* Comparer zones */}
      <div className="compare-zones">
        <h2>Comparer deux zones</h2>
        <select value={zoneA} onChange={(e) => setZoneA(e.target.value)}>
          <option value="CentreVille">CentreVille</option>
          <option value="Nord">Nord</option>
          <option value="Sud">Sud</option>
          <option value="Est">Est</option>
          <option value="Ouest">Ouest</option>
        </select>
        <select value={zoneB} onChange={(e) => setZoneB(e.target.value)}>
          <option value="CentreVille">CentreVille</option>
          <option value="Nord">Nord</option>
          <option value="Sud">Sud</option>
          <option value="Est">Est</option>
          <option value="Ouest">Ouest</option>
        </select>
        <button onClick={compareZones}>Comparer</button>
        {compareResult && <p>Zone avec meilleure qualité: {compareResult.betterZone}</p>}
      </div>
    </div>
  );
}
