import { useEffect, useState } from "react"

import API from "../services/api"

import LogsViewer from "../components/LogsViewer"

const LogsExplorer = () => {

  const [logs, setLogs] = useState([])

  const fetchLogs = async () => {

    try {

      const response = await API.get("/logs/")

      setLogs(response.data.logs)

    } catch (error) {

      console.error(error)
    }
  }

  useEffect(() => {

    fetchLogs()

    const interval = setInterval(fetchLogs, 5000)

    return () => clearInterval(interval)

  }, [])

  return (

    <div>

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold mb-2">
            Logs Explorer
          </h1>

          <p className="text-slate-400">
            Real-time operational and remediation logs
          </p>

        </div>

        <div className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-lg">
          Live Logs Stream
        </div>

      </div>

      {/* Summary Cards */}

      <div className="grid grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">

          <p className="text-slate-400 mb-2">
            Total Logs
          </p>

          <h2 className="text-3xl font-bold text-blue-400">
            {logs.length}
          </h2>

        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">

          <p className="text-slate-400 mb-2">
            AI RCA Events
          </p>

          <h2 className="text-3xl font-bold text-purple-400">
            12
          </h2>

        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">

          <p className="text-slate-400 mb-2">
            Remediations
          </p>

          <h2 className="text-3xl font-bold text-green-400">
            9
          </h2>

        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl">

          <p className="text-slate-400 mb-2">
            Critical Alerts
          </p>

          <h2 className="text-3xl font-bold text-red-400">
            3
          </h2>

        </div>

      </div>

      {/* Operational Timeline */}

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl mb-8">

        <h2 className="text-2xl font-semibold mb-6">
          Operational Timeline
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-red-500">
            CPU spike detected on DynamicOrchestratorServer.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-purple-500">
            Gemini AI generated root cause analysis.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-yellow-500">
            Severity classified as HIGH.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-blue-500">
            Restart nginx remediation approved.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-green-500">
            SSM remediation executed successfully.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg border-l-4 border-green-500">
            Incident resolved successfully.
          </div>

        </div>

      </div>

      {/* Logs Stream */}

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-semibold">
            Infrastructure Logs
          </h2>

          <input
            type="text"
            placeholder="Search logs..."
            className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 outline-none text-white"
          />

        </div>

        <LogsViewer logs={logs} />

      </div>

    </div>
  )
}

export default LogsExplorer