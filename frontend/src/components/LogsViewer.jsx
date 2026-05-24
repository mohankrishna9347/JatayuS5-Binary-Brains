const LogsViewer = ({ logs }) => {

  return (

    <div className="space-y-4">

      {logs.map((log, index) => (

        <div
          key={index}
          className="bg-slate-900 border border-slate-800 p-4 rounded-xl"
        >

          <div className="flex justify-between items-center mb-2">

            <div className="flex gap-3">

              <span className="text-blue-400 font-semibold">
                {log.service}
              </span>

              <span className={`px-3 py-1 rounded-full text-xs ${
                log.level === "ERROR"
                  ? "bg-red-500/20 text-red-400"
                  : log.level === "WARNING"
                  ? "bg-yellow-500/20 text-yellow-400"
                  : "bg-green-500/20 text-green-400"
              }`}>
                {log.level}
              </span>

            </div>

            <span className="text-slate-500 text-sm">
              {log.timestamp}
            </span>

          </div>

          <p className="text-slate-300">
            {log.message}
          </p>

        </div>
      ))}

    </div>
  )
}

export default LogsViewer