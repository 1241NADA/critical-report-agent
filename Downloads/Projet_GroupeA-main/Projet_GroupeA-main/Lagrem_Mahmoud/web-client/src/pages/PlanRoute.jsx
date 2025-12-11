import { useState } from "react";
import api from "../api/gateway";
import Loader from "../components/Loader";

export default function PlanRoute() {
  const [zone, setZone] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function plan() {
    if (!zone.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await api.get(`/api/plan-route?zone=${zone}`);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError("Impossible de récupérer l'analyse de la zone.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="planroute-container p-6 max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">🗺️ Analyse Urbaine Intelligente</h1>
          <p className="text-gray-600 mt-1">Planification automatique basée sur l'orchestrateur</p>
        </div>

        <div className="flex items-center bg-red-600 text-white px-3 py-1 rounded-full shadow text-sm">
          <span className="animate-pulse mr-2">●</span> En direct
        </div>
      </div>

      {/* Form */}
      <div className="bg-white shadow-md border rounded-lg p-6">
        <label className="block font-semibold mb-2 text-gray-700">Zone à analyser</label>

        <input
          type="text"
          placeholder="Ex : CentreVille, Nord, Parc B..."
          value={zone}
          onChange={(e) => setZone(e.target.value)}
          className="w-full border px-4 py-2 rounded-md focus:ring focus:ring-blue-200"
        />

        <button
          onClick={plan}
          className="w-full mt-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          🔍 Lancer l'analyse
        </button>
      </div>

      {/* Loader */}
      {loading && (
        <div className="mt-6 flex justify-center">
          <Loader />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-6 bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg">
          ⚠️ {error}
        </div>
      )}

      {/* Results Cards */}
      {result && !loading && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Mobilité */}
          <div className="p-5 bg-white border rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-700 flex items-center">
              🚍 Mobilité
            </h2>
            <p className="mt-3 text-gray-700">
              {result.mobility?.summary || "Données de mobilité indisponibles"}
            </p>
          </div>

          {/* Air Quality */}
          <div className="p-5 bg-white border rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-green-700 flex items-center">
              🌬️ Qualité de l'air
            </h2>
            <p className="mt-3 text-gray-700">
              AQI : <span className="font-bold">{result.air?.aqi ?? "N/A"}</span>
            </p>
          </div>

          {/* Urban Info (GraphQL) */}
          <div className="p-5 bg-white border rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-purple-700 flex items-center">
              🏙️ Urban Info
            </h2>
            <p className="mt-3 text-gray-700">
              {result.urban?.summary || "Informations urbaines indisponibles"}
            </p>
          </div>

          {/* Emergency (gRPC) */}
          <div className="p-5 bg-white border rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-red-700 flex items-center">
              🚑 Urgences
            </h2>
            <p className="mt-3 text-gray-700">
              Position équipe :{" "}
              {result.emergency?.teamLocation
                ? `${result.emergency.teamLocation.latitude}, ${result.emergency.teamLocation.longitude}`
                : "Aucune équipe active"}
            </p>
          </div>
        </div>
      )}

      {/* Raw JSON */}
      {result && !loading && (
        <details className="mt-8">
          <summary className="cursor-pointer text-gray-700 font-semibold">
            📦 Voir les données JSON
          </summary>

          <pre className="mt-3 bg-black text-green-400 p-4 rounded-lg text-sm overflow-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </details>
      )}
    </div>
  );
}
