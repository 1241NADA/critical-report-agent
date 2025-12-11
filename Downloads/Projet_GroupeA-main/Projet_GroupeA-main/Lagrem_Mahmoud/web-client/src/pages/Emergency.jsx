import { useState } from "react";
import api from "../api/gateway";

export default function Emergency() {
  const [response, setResponse] = useState(null);

  function sendIncident() {
    api.post("/api/report-incident", {
      type: "fire",
      location: "Rue de Marseille",
      description: "Incendie déclaré"
    })
    .then(res => setResponse(res.data))
    .catch(err => setResponse("Erreur"));
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Signaler un incident</h1>

      <button
        onClick={sendIncident}
        className="px-4 py-2 bg-red-600 text-white rounded shadow hover:bg-red-700"
      >
        🚨 Envoyer incident
      </button>

      {response && (
        <div className="mt-4 p-4 bg-green-200 rounded">
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
