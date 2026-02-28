import { Ico, IC } from "../../icons";
import { useTheme } from "../ThemeContext";
import { Activity } from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", icon: IC.dashboard },
  { label: "Appointments", icon: IC.calendar },
  { label: "Patients", icon: IC.patients, active: true },
  { label: "Immunization", icon: IC.immunize },
  { label: "Tasks", icon: IC.tasks },
  { label: "Admissions", icon: IC.admissions },
  { label: "Documents", icon: IC.documents },
  { label: "Messages", icon: IC.messages },
  { label: "Analytics", icon: IC.analytics },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { dark, toggle } = useTheme();

  return (
    <aside
      className={`flex flex-col h-full text-white transition-all duration-300
        ${collapsed ? "w-[64px]" : "w-[240px]"}
        ${dark ? "bg-[#060d12]" : "bg-[#0e2d3c]"}`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 py-4 border-b border-white/10 min-h-[52px]">
        <div className="shrink-0 w-10 h-10 rounded-full border-2 border-cyan-400/60 bg-white flex items-center justify-center overflow-hidden">
          <img src="/logo.png" alt="CalOne Logo" className="w-full h-full object-contain scale-120" />
        </div>
        {!collapsed && (
          <span className="text-[22px] font-bold tracking-wide whitespace-nowrap bg-gradient-to-r from-cyan-400 to-green-500 bg-clip-text text-transparent">
            CalOne
          </span>
        )}
        <button
          onClick={onToggle}
          className={`shrink-0 w-6 h-6 rounded flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all ${collapsed ? "mx-auto" : "ml-auto"}`}
        >
          <Ico path={collapsed ? IC.chevR : IC.chevL} size={14} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            title={collapsed ? item.label : ""}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium transition-all relative
              ${item.active
                ? "bg-white/10 text-white border-r-[3px] border-cyan-400"
                : "text-white/55 hover:text-white hover:bg-white/5"
              }`}
          >
            <Ico path={item.icon} size={17} cls="shrink-0" />
            {!collapsed && (
              <span className="whitespace-nowrap">{item.label}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Theme Toggle */}
      <div className="px-3 py-4 border-t border-white/10">
        {collapsed ? (
          <button
            onClick={toggle}
            title={dark ? "Switch to Light" : "Switch to Dark"}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center mx-auto text-sm transition-colors"
          >
            {dark ? "☀" : "🌙"}
          </button>
        ) : (
          <div className="flex bg-white/10 rounded-full p-0.5 text-[11px] font-semibold">
            <button
              onClick={() => dark && toggle()}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full transition-all
                ${!dark ? "bg-white text-[#0e2d3c] shadow" : "text-white/50 hover:text-white"}`}
            >
              ☀ <span>Light Mode</span>
            </button>
            <button
              onClick={() => !dark && toggle()}
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-full transition-all
                ${dark ? "bg-slate-700 text-white shadow" : "text-white/50 hover:text-white"}`}
            >
              🌙 <span>Dark Mode</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
