import { Ico, IC } from "../../icons";
import { useTheme } from "../ThemeContext";

export default function TopBar({ onMenuClick }) {
  const { dark } = useTheme();

  return (
    <header
      className={`h-[52px] flex items-center justify-between px-5 shrink-0 border-b transition-colors duration-300
      ${
        dark
          ? "bg-[#0d1f29] border-white/10 text-gray-300"
          : "bg-white border-gray-200 text-gray-500"
      }`}
    >
      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className={`lg:hidden mr-2 transition-colors ${dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-[#0e2d3c]"}`}
        >
          <Ico path={IC.menu} size={20} />
        </button>
        <nav
          className={`text-[13px] flex items-center gap-1.5 ${dark ? "text-gray-400" : "text-gray-500"}`}
        >
          <span
            className={`cursor-pointer transition-colors ${dark ? "hover:text-cyan-400" : "hover:text-[#0e2d3c]"}`}
          >
            Dashboard
          </span>
          <Ico
            path={IC.chevR}
            size={13}
            cls={dark ? "text-gray-600" : "text-gray-400"}
          />
          <span
            className={`cursor-pointer transition-colors ${dark ? "hover:text-cyan-400" : "hover:text-[#0e2d3c]"}`}
          >
            Patients
          </span>
          <Ico
            path={IC.chevR}
            size={13}
            cls={dark ? "text-gray-600" : "text-gray-400"}
          />
          <span
            className={`font-semibold ${dark ? "text-cyan-300" : "text-[#0e2d3c]"}`}
          >
            Laura Sam
          </span>
        </nav>
      </div>

      {/* Right: icons + avatar */}
      <div
        className={`flex items-center gap-3 ${dark ? "text-gray-400" : "text-gray-500"}`}
      >
        {[IC.search, IC.help, IC.settings].map((ic, i) => (
          <button
            key={i}
            className={`transition-colors ${dark ? "hover:text-cyan-400" : "hover:text-[#0e2d3c]"}`}
          >
            <Ico path={ic} size={17} />
          </button>
        ))}
        <button
          className={`relative transition-colors ${dark ? "hover:text-cyan-400" : "hover:text-[#0e2d3c]"}`}
        >
          <Ico path={IC.bell} size={17} />
          <span
            className={`absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border ${dark ? "border-[#0d1f29]" : "border-white"}`}
          />
        </button>
        <button
          className={`transition-colors ${dark ? "hover:text-cyan-400" : "hover:text-[#0e2d3c]"}`}
        >
          <Ico path={IC.logout} size={17} />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#0e2d3c] text-white flex items-center justify-center text-[11px] font-bold select-none">
          AK
        </div>
      </div>
    </header>
  );
}
