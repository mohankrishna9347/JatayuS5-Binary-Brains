import { useEffect, useState } from "react"

import API from "../services/api"

const RCAAnalysis = () => {

  const [incidents, setIncidents] = useState([])

  const fetchIncidents = async () => {

    try {

      const response = await API.get("/incidents/")

      setIncidents(response.data.incidents)

    } catch (error) {

      console.error(error)
    }
  }

  useEffect(() => {

    fetchIncidents()

    const interval = setInterval(fetchIncidents, 5000)

    return () => clearInterval(interval)

  }, [])

  return (

    <div>

      <h1 className="text-4xl font-bold mb-6">
        Root Cause Analysis Center
      </h1>

      <div className="space-y-6">

        {incidents.map((incident, index) => (

          <div
            key={index}
            className="bg-slate-900 p-6 rounded-xl border border-slate-800"
          >

            <div className="flex justify-between items-center mb-4">

              <h2 className="text-2xl font-semibold">
                {incident.alarm}
              </h2>

              <span className={`px-3 py-1 rounded-full text-sm ${
                incident.severity === "Critical"
                  ? "bg-red-500/20 text-red-400"
                  : incident.severity === "High"
                  ? "bg-orange-500/20 text-orange-400"
                  : incident.severity === "Medium"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-green-500/20 text-green-400"
              }`}>
                {incident.severity}
              </span>

            </div>

            <div className="mb-4">

              <h3 className="text-lg font-semibold mb-2 text-blue-400">
                AI Confidence
              </h3>

              <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg inline-block">
                {incident.ai_confidence}
              </div>

            </div>

            <div className="mb-4">

              <h3 className="text-lg font-semibold mb-2 text-purple-400">
                Root Cause Intelligence
              </h3>

              <p className="text-slate-300 whitespace-pre-wrap">
                {incident.analysis}
              </p>

            </div>

            <div>

              <h3 className="text-lg font-semibold mb-2 text-green-400">
                Automation Decision
              </h3>

              <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg inline-block">
                {incident.automation}
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default RCAAnalysis