import { AlertTriangle, MapPin, Clock } from "lucide-react"

interface Incident {
  id: number
  type: string
  location: string
  severity: "haute" | "moyenne" | "basse"
}

interface AlertCardProps {
  title: string
  description: string
  count: number
  incidents: Incident[]
}

export default function AlertCard({ title, description, count, incidents }: AlertCardProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "haute":
        return "bg-red-900/30 text-red-200 border-red-500/30"
      case "moyenne":
        return "bg-yellow-900/30 text-yellow-200 border-yellow-500/30"
      case "basse":
        return "bg-blue-900/30 text-blue-200 border-blue-500/30"
      default:
        return "bg-slate-800 text-slate-200"
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 rounded-xl p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            {title}
          </h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-orange-900/30 text-orange-400 font-bold text-lg">
          {count}
        </div>
      </div>

      <div className="space-y-3">
        {incidents.map((incident) => (
          <div
            key={incident.id}
            className={`p-3 rounded-lg border ${getSeverityColor(incident.severity)} transition-all hover:shadow-lg`}
          >
            <div className="flex items-start justify-between mb-2">
              <span className="font-medium text-sm">{incident.type}</span>
              <span className="text-xs opacity-75">
                <Clock className="w-3 h-3 inline mr-1" />2 min
              </span>
            </div>
            <div className="flex items-center gap-1 text-xs opacity-80">
              <MapPin className="w-3 h-3" />
              {incident.location}
            </div>
          </div>
        ))}
      </div>

      {count === 0 && (
        <div className="text-center py-8 text-slate-400">
          <div className="text-4xl mb-2">✓</div>
          <p className="text-sm">Aucun incident actuellement</p>
        </div>
      )}
    </div>
  )
}
