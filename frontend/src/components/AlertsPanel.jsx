const AlertsPanel = ({ alarms }) => {

  return (

    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">

      <h2 className="text-2xl font-semibold mb-6">
        Active CloudWatch Alarms
      </h2>

      <div className="space-y-4">

        {alarms.map((alarm, index) => (

          <div
            key={index}
            className="bg-slate-950 p-4 rounded-xl border border-slate-800"
          >

            <div className="flex justify-between items-center mb-2">

              <h3 className="text-lg font-semibold text-red-400">
                {alarm.name}
              </h3>

              <span className={`px-3 py-1 rounded-full text-sm ${
                alarm.state === "ALARM"
                  ? "bg-red-500/20 text-red-400"
                  : "bg-green-500/20 text-green-400"
              }`}>
                {alarm.state}
              </span>

            </div>

            <p className="text-slate-400 text-sm">
              {alarm.reason}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default AlertsPanel