const MetricsCards = ({ metrics }) => {

  const cards = [
    {
      title: "CPU Usage",
      value: `${metrics.cpu || 0}%`,
      color: "text-blue-400"
    },
    {
      title: "Memory Usage",
      value: `${metrics.memory || 0}%`,
      color: "text-green-400"
    },
    {
      title: "Disk Usage",
      value: `${metrics.disk || 0}%`,
      color: "text-yellow-400"
    },
    {
      title: "Network Traffic",
      value: `${metrics.network || 0} MB/s`,
      color: "text-purple-400"
    }
  ]

  return (

    <div className="grid grid-cols-4 gap-6">

      {cards.map((card, index) => (

        <div
          key={index}
          className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-600 transition-all duration-300"
        >

          <p className="text-slate-400 mb-2">
            {card.title}
          </p>

          <h2 className={`text-3xl font-bold ${card.color}`}>
            {card.value}
          </h2>

        </div>
      ))}

    </div>
  )
}

export default MetricsCards