import { useEffect, useState } from "react"

import API from "../services/api"

const AlertsIncidents = () => {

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
        Alerts & Incidents
      </h1>

      <div className="space-y-6">

        {incidents.map((incident, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-slate-800 p-6 rounded-xl"
          >

            <div className="flex justify-between items-center mb-4">

              <h2 className="text-2xl font-semibold text-red-400">
                {incident.alarm}
              </h2>

              <span className="text-slate-400">
                {incident.severity}
              </span>

            </div>

            <p className="text-slate-300 mb-2">
              Metric: {incident.metric}
            </p>

            <p className="text-slate-300 mb-2">
              Current Value: {incident.value}
            </p>

            <p className="text-slate-400 text-sm">
              {incident.timestamp}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default AlertsIncidents