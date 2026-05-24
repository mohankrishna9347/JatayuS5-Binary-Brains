const Navbar = () => {

  return (

    <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex justify-between items-center">

      <div>

        <h1 className="text-2xl font-bold text-white">
          Dynamic IT Operations Orchestrator
        </h1>

        <p className="text-slate-400 text-sm">
          AI-Powered Self-Healing AIOps Platform
        </p>

        <div className="flex gap-3 mt-3">

          <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-lg text-xs">
            CloudWatch Connected
          </div>

          <div className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-lg text-xs">
            Gemini AI Active
          </div>

          <div className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-lg text-xs">
            Self-Healing Enabled
          </div>

        </div>

      </div>

      <div className="flex gap-4">

        <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm animate-pulse">
          Active Alerts: 2
        </div>

        <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg text-sm">
          AI Engine Active
        </div>

      </div>

    </div>
  )
}

export default Navbar