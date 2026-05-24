import API from "../services/api"

const RemediationPanel = () => {

  const instanceId = "i-0a181c1097354fdb7"

  const restartNginx = async () => {

    await API.post("/remediation/restart-nginx", {
      instance_id: instanceId
    })

    alert("Nginx restart remediation executed")
  }

  const rebootInstance = async () => {

    await API.post("/remediation/reboot-instance", {
      instance_id: instanceId
    })

    alert("Instance reboot remediation executed")
  }

  return (

    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">

      <h2 className="text-2xl font-semibold mb-6">
        Remediation Actions
      </h2>

      <div className="flex gap-4">

        <button
          onClick={restartNginx}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
        >
          Restart Nginx
        </button>

        <button
          onClick={rebootInstance}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Reboot Instance
        </button>

      </div>

    </div>
  )
}

export default RemediationPanel