import { useEffect, useState } from "react"

import API from "../services/api"

const AIReasons = () => {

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
        AI Decisions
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

              <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm">
                {incident.severity}
              </span>

            </div>

          <p className="text-slate-300 mb-3 line-clamp-3">
  {incident.analysis}
</p>

            <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg inline-block">
              {incident.automation}
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default AIReasons