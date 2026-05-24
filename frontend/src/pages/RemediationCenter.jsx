import RemediationPanel from "../components/RemediationPanel"

const RemediationCenter = () => {

  return (

    <div>

      <h1 className="text-4xl font-bold mb-6">
        Remediation Center
      </h1>

      {/* Remediation Actions */}

      <div className="grid grid-cols-2 gap-6 mb-8">

        {/* Restart Nginx */}

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-semibold">
              Restart Nginx
            </h2>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              Executed
            </span>

          </div>

          <p className="text-slate-300 mb-4">
            AI remediation successfully restarted nginx service after detecting high CPU utilization.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
            Execute Again
          </button>

        </div>

        {/* Log Cleanup */}

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-semibold">
              Cleanup Logs
            </h2>

            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
              Completed
            </span>

          </div>

          <p className="text-slate-300 mb-4">
            Disk cleanup remediation removed old log files and optimized storage utilization.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
            Execute Cleanup
          </button>

        </div>

        {/* Reboot Instance */}

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-semibold">
              Reboot EC2 Instance
            </h2>

            <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
              Awaiting Approval
            </span>

          </div>

          <p className="text-slate-300 mb-4">
            AI detected severe memory pressure and recommended instance reboot remediation.
          </p>

          <div className="flex gap-4">

            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition">
              Approve
            </button>

            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition">
              Reject
            </button>

          </div>

        </div>

        {/* Autoscaling */}

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-semibold">
              Infrastructure Autoscaling
            </h2>

            <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm">
              Approval Required
            </span>

          </div>

          <p className="text-slate-300 mb-4">
            AI recommends launching additional EC2 capacity due to sustained infrastructure load.
          </p>

          <div className="flex gap-4">

            <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition">
              Approve Scaling
            </button>

            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition">
              Reject
            </button>

          </div>

        </div>

      </div>

      {/* Remediation History */}

      <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">

        <h2 className="text-2xl font-semibold mb-6">
          Recent Remediation Actions
        </h2>

        <div className="space-y-4">

          <div className="bg-slate-950 p-4 rounded-lg">
            Restart nginx remediation executed successfully.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg">
            Disk cleanup remediation completed successfully.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg">
            EC2 reboot recommendation awaiting administrator approval.
          </div>

          <div className="bg-slate-950 p-4 rounded-lg">
            AI autoscaling recommendation generated for sustained CPU spikes.
          </div>

        </div>

      </div>

    </div>
  )
}

export default RemediationCenter