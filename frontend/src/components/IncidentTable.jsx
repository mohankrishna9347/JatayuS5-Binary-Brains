const IncidentTable = ({ incidents }) => {

  return (

    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">

      <h2 className="text-2xl font-semibold mb-6">
        Incident Timeline
      </h2>

      <input
        type="text"
        placeholder="Search incidents..."
        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 mb-6 text-white outline-none"
      />

      <div className="space-y-4">

        {incidents.map((incident, index) => (

          <div
            key={index}
            className="bg-slate-950 p-4 rounded-lg border border-slate-800"
          >

            <div className="flex justify-between items-center mb-2">

              <h3 className="text-lg font-semibold text-red-400">
                {incident.alarm}
              </h3>

              <span className="text-sm text-slate-500">
                {incident.timestamp || "Live"}
              </span>

            </div>

            <div className="flex gap-3 mb-3">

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

             

              <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">
                {incident.automation}
              </span>

            </div>

            <p className="text-slate-300 mb-2">
              Metric: {incident.metric}
            </p>

            <p className="text-slate-300 mb-2">
              Current Value: {incident.value}
            </p>

            <div className="bg-slate-900 p-3 rounded-lg mt-3">

              <p className="text-slate-200 whitespace-pre-wrap text-sm">
                {incident.analysis}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default IncidentTable