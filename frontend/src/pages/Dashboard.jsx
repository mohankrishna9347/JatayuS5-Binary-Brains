import { useEffect, useState } from "react"

import API from "../services/api"

import Navbar from "../components/Navbar"
import MetricsCards from "../components/MetricsCards"
import IncidentTable from "../components/IncidentTable"
import RemediationPanel from "../components/RemediationPanel"
import LiveCharts from "../components/LiveCharts"
import AlertsPanel from "../components/AlertsPanel"

const Dashboard = () => {

  const [incidents, setIncidents] = useState([])

  const [metrics, setMetrics] = useState({})

  const [metricsHistory, setMetricsHistory] = useState([])

  const [alarms, setAlarms] = useState([])

  const fetchIncidents = async () => {

    try {

      const response = await API.get("/incidents/")

      setIncidents(response.data.incidents)

    } catch (error) {

      console.error(error)
    }
  }

  const fetchAlarms = async () => {

    try {

      const response = await API.get("/alarms/")

      setAlarms(response.data.alarms)

    } catch (error) {

      console.error(error)
    }
  }

  const fetchMetrics = async () => {

    try {

      const response = await API.get("/metrics/")

      setMetrics(response.data)

      setMetricsHistory(prev => [

        ...prev.slice(-9),

        {
          ...response.data,
          time: new Date().toLocaleTimeString()
        }
      ])

    } catch (error) {

      console.error(error)
    }
  }

  useEffect(() => {

    fetchIncidents()

    fetchMetrics()

    fetchAlarms()

    const alarmsInterval = setInterval(fetchAlarms, 10000)

    const incidentInterval = setInterval(fetchIncidents, 10000)

    const metricsInterval = setInterval(fetchMetrics, 5000)

    return () => {

      clearInterval(incidentInterval)

      clearInterval(metricsInterval)

      clearInterval(alarmsInterval)
    }

  }, [])

  return (

    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="p-6 space-y-6">

        <MetricsCards metrics={metrics} />

        <LiveCharts metricsHistory={metricsHistory} />

        <AlertsPanel alarms={alarms} />

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">

          <h2 className="text-2xl font-semibold mb-4">
            Operational Insights
          </h2>

          <div className="space-y-3">

            <div className="bg-slate-950 p-4 rounded-lg">
              AI detected abnormal CPU behavior pattern.
            </div>

            <div className="bg-slate-950 p-4 rounded-lg">
              Remediation engine successfully restarted nginx.
            </div>

            <div className="bg-slate-950 p-4 rounded-lg">
              Incident severity increased to HIGH.
            </div>

          </div>

        </div>

        <IncidentTable incidents={incidents} />

        <RemediationPanel />

      </div>

    </div>
  )
}

export default Dashboard