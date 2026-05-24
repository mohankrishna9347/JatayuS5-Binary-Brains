import { Link, useLocation } from "react-router-dom"

const Sidebar = () => {

  const location = useLocation()

  const menuItems = [

    {
      name: "Dashboard",
      path: "/"
    },

    {
      name: "Alerts & Incidents",
      path: "/incidents"
    },

    {
      name: "AI Decisions",
      path: "/ai-decisions"
    },

    {
      name: "Root Cause Analysis",
      path: "/rca"
    },

    {
      name: "Remediation Center",
      path: "/remediation"
    },

    {
      name: "Logs Explorer",
      path: "/logs"
    },

    {
      name: "System Health",
      path: "/health"
    }
  ]

  return (

   <div className="w-72 h-screen sticky top-0 bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="p-6 border-b border-slate-800">

        <h1 className="text-2xl font-bold">
          Dynamic IT Ops
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          AI Self-Healing Platform
        </p>

      </div>

      <div className="flex-1 p-4 space-y-2">

        {menuItems.map((item) => (

          <Link
            key={item.path}
            to={item.path}
            className={`block px-4 py-3 rounded-xl transition-all duration-200 ${
              location.pathname === item.path
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            {item.name}
          </Link>
        ))}

      </div>

      <div className="p-4 border-t border-slate-800">

        <div className="bg-green-500/20 text-green-400 px-4 py-3 rounded-xl text-sm">
          AI Engine Operational
        </div>

      </div>

    </div>
  )
}

export default Sidebar