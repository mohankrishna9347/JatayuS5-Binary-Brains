const SystemHealth = () => {

  return (
<div className="grid grid-cols-4 gap-6">

  <div className="bg-slate-900 p-6 rounded-xl">

    <p className="text-slate-400 mb-2">
      Total Incidents
    </p>

    <h2 className="text-4xl font-bold text-blue-400">
      14
    </h2>

  </div>

  <div className="bg-slate-900 p-6 rounded-xl">

    <p className="text-slate-400 mb-2">
      Critical Incidents
    </p>

    <h2 className="text-4xl font-bold text-red-400">
      3
    </h2>

  </div>

  <div className="bg-slate-900 p-6 rounded-xl">

    <p className="text-slate-400 mb-2">
      Auto Remediated
    </p>

    <h2 className="text-4xl font-bold text-green-400">
      9
    </h2>

  </div>

  <div className="bg-slate-900 p-6 rounded-xl">

    <p className="text-slate-400 mb-2">
      AI RCA Generated
    </p>

    <h2 className="text-4xl font-bold text-purple-400">
      14
    </h2>

  </div>

</div>
  )
}

export default SystemHealth