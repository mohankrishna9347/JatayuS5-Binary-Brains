import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import MainLayout from "./layouts/MainLayout"

import Dashboard from "./pages/Dashboard"
import AlertsIncidents from "./pages/AlertsIncidents"
import AIReasons from "./pages/AIReasons"
import RCAAnalysis from "./pages/RCAAnalysis"
import RemediationCenter from "./pages/RemediationCenter"
import LogsExplorer from "./pages/LogsExplorer"
import SystemHealth from "./pages/SystemHealth"

function App() {

  return (

    <BrowserRouter>

      <MainLayout>

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route
            path="/incidents"
            element={<AlertsIncidents />}
          />

          <Route
            path="/ai-decisions"
            element={<AIReasons />}
          />

          <Route
            path="/rca"
            element={<RCAAnalysis />}
          />

          <Route
            path="/remediation"
            element={<RemediationCenter />}
          />

          <Route
            path="/logs"
            element={<LogsExplorer />}
          />

          <Route
            path="/health"
            element={<SystemHealth />}
          />

        </Routes>

      </MainLayout>

    </BrowserRouter>
  )
}

export default App