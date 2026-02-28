import { Ico, IC } from "../../icons";
import { useTheme } from "../ThemeContext";

function PTag({ color, children }) {
  return (
    <span
      className={`${color} text-white text-[10px] px-2 py-[2px] rounded-full font-medium whitespace-nowrap`}
    >
      {children}
    </span>
  );
}

export default function PatientBanner() {
  const { dark } = useTheme();

  return (
    <div
      className={`px-5 py-3 flex flex-wrap items-center gap-x-4 gap-y-2 transition-colors duration-300
      ${dark ? "bg-[#040c12]" : "bg-[#0e2d3c]"}`}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className="w-[52px] h-[52px] rounded-xl bg-slate-500 flex items-center justify-center text-white text-lg font-bold">
          LS
        </div>
        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyan-400 flex items-center justify-center">
          <Ico path={IC.check} size={10} stroke="white" />
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          <h1 className="text-white text-[17px] font-bold mr-1">Laura Sam</h1>
          <PTag color="bg-purple-600">🗓 10 Nov 2000 (25 yrs)</PTag>
          <PTag color="bg-sky-600">♂ Male</PTag>
          <PTag color="bg-amber-600">🌍 Asian</PTag>
          <PTag color="bg-emerald-600">🩸 O +ve</PTag>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-0.5 text-[11px] text-white/60">
          <span className="flex items-center gap-1">
            <Ico path={IC.idcard} size={11} /> MRN123456
          </span>
          <span className="flex items-center gap-1">
            <Ico path={IC.mail} size={11} /> patient@gmail.com
          </span>
          <span className="flex items-center gap-1">
            <Ico path={IC.phone} size={11} /> +91 9876543210
          </span>
          <span className="flex items-center gap-1">
            <Ico path={IC.phone} size={11} /> +91 9876543210
          </span>
        </div>
      </div>

      {/* Appt + End Visit */}
      <div className="shrink-0 flex items-center gap-4">
        <div className="text-right text-[11px] text-white/60 leading-5">
          <div>
            Appt. ID: <span className="text-white">Scheduled</span>
          </div>
          <div>
            Status: <span className="text-white">Scheduled</span>
          </div>
        </div>
        <Ico path={IC.chevD} size={14} cls="text-white/40" />
        <button className="bg-red-500 hover:bg-red-600 text-white text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors whitespace-nowrap">
          End Visit <Ico path={IC.chevR} size={13} />
        </button>
      </div>
    </div>
  );
}
