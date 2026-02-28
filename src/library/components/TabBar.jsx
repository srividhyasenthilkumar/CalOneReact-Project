import { useTheme } from "../ThemeContext";
import {
  Menu,
  Clock,
  Heart,
  ClipboardList,
  Activity,
  FileText,
  Search,
  Pill,
  FlaskConical,
  CheckSquare,
  Folder
} from "lucide-react";

// ── Each tab: label + Lucide Icon component reference ───────────────────────
const TABS = [
  { label: "Patient Snapshot", icon: <Menu size={16} /> },
  { label: "Visit Summaries", icon: <Clock size={16} /> },
  { label: "Health History", icon: <Heart size={16} /> },
  { label: "Current Encounter", icon: <ClipboardList size={16} /> },
  { label: "Vitals", icon: <Activity size={16} /> },
  { label: "Clinical notes", icon: <FileText size={16} /> },
  { label: "Physical exam", icon: <Search size={16} /> },
  { label: "RX Orders", icon: <Pill size={16} /> },
  { label: "Lab Orders", icon: <FlaskConical size={16} /> },
  { label: "Action Items", icon: <CheckSquare size={16} /> },
  { label: "Documents", icon: <Folder size={16} /> },
];

export default function TabBar({ active, setActive }) {
  const { dark } = useTheme();

  return (
    <div
      className={`overflow-x-auto scrollbar-hide shrink-0 border-b transition-colors duration-300
        ${dark ? "bg-[#0d1f29] border-white/10" : "bg-white border-gray-200"}`}
    >
      <div className="flex min-w-max">
        {TABS.map((tab) => {
          const isActive = active === tab.label;

          return (
            <button
              key={tab.label}
              onClick={() => setActive(tab.label)}
              className={`flex items-center gap-1.5 px-4 py-3 text-[12px] font-medium
                whitespace-nowrap border-b-2 transition-all
                ${isActive
                  ? dark
                    ? "border-cyan-400 text-cyan-300"
                    : "border-[#0e2d3c] text-[#0e2d3c]"
                  : dark
                    ? "border-transparent text-gray-500 hover:text-gray-300 hover:border-gray-600"
                    : "border-transparent text-gray-400 hover:text-gray-700 hover:border-gray-300"
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}