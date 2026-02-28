import { useState } from "react";
import { ThemeProvider, useTheme } from "../library/ThemeContext";

import Sidebar        from "./components/Sidebar";
import TopBar         from "./components/TopBar";
import PatientBanner  from "./components/PatientBanner";
import TabBar         from "./components/TabBar";
import MedicalSummary from "./components/MedicalSummary";
import PurposeOfVisit from "./components/PurposeOfVisit";
import MedicalHistory from "../vaccines/MedicalHistory";
import MedicationDocs from "../vaccines/MedicationDocs";
import RightPanel     from "../vaccines/RightPanel";

function Dashboard() {
  const { dark } = useTheme();
  const [activeTab,        setActiveTab]        = useState("Patient Snapshot");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen,    setMobileNavOpen]    = useState(false);

  return (
    <div className={`flex h-screen overflow-hidden font-[system-ui,sans-serif] transition-colors duration-300
      ${dark ? "bg-[#071018]" : "bg-gray-100"}`}
    >
      {/* DESKTOP SIDEBAR */}
      <div className="hidden lg:flex flex-col shrink-0">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((c) => !c)}
        />
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="shrink-0 flex flex-col shadow-2xl" style={{ width: 240 }}>
            <Sidebar collapsed={false} onToggle={() => setMobileNavOpen(false)} />
          </div>
          <button
            className="flex-1 bg-black/50"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
          />
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar onMenuClick={() => setMobileNavOpen(true)} />
        <PatientBanner />
        <TabBar active={activeTab} setActive={setActiveTab} />

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
          <div className="grid gap-4
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_280px]
          ">
            <MedicalSummary />
            <PurposeOfVisit />
            <MedicalHistory />
            <MedicationDocs />
            <div className="sm:col-span-2 xl:col-span-1">
              <RightPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}